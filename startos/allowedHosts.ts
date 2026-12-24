type HostEntry = { readonly hostname: string }

export type HostForAllowedHosts = {
  readonly bindings?: {
    readonly [internalPort: number]:
      | {
          readonly addresses?: { readonly effective?: readonly HostEntry[] }
          readonly interfaces?: {
            readonly [id: string]:
              | {
                  readonly addressInfo?: {
                    readonly hostnames?: readonly HostEntry[]
                  }
                }
              | undefined
          }
        }
      | undefined
  }
} | null

// Always allowed by backend/security_headers.py (LOCAL_NAMES), so they are
// omitted here: a host with only loopback addresses leaves the setting unset
// until its real addresses arrive, and on StartOS the app's start-up line
// counts the other addresses only.
const LOCAL_NAMES = new Set(['127.0.0.1', 'localhost', '[::1]'])
// The host watcher re-runs whenever StartOS updates addresses and this set
// lives for the lifetime of the package process, so cap both entry count and
// length to keep warnings bounded in memory and logs.
const MAX_LOGGED_DROPPED = 64
const MAX_LOGGED_CHARS = 60
const loggedDroppedHosts = new Set<string>()

function logDroppedHostnameOnce(trimmed: string): void {
  let shown: string
  if (trimmed.includes('@')) {
    shown = 'a value with "@" in it'
  } else {
    const safe = trimmed.replace(/[^\x20-\x7e]/g, '?')
    shown = JSON.stringify(
      safe.length > MAX_LOGGED_CHARS
        ? `${safe.slice(0, MAX_LOGGED_CHARS)}…`
        : safe,
    )
  }
  if (
    loggedDroppedHosts.has(shown) ||
    loggedDroppedHosts.size >= MAX_LOGGED_DROPPED
  ) {
    return
  }
  loggedDroppedHosts.add(shown)
  console.warn(
    `BTCTX_ALLOWED_HOSTS: ignoring unusable hostname from StartOS: ${shown}`,
  )
}

function parseHostnameToken(input: string): string | null {
  if (/[\s/@?#\\,]/.test(input)) return null
  const candidate = input.includes(':')
    ? `[${input.replace(/^\[(.+)\]$/, '$1').split('%', 1)[0]}]`
    : input
  try {
    const hostname = new URL(`http://${candidate}`).hostname
    const token = hostname.replace(/\.+$/, '')
    return /^(?:[a-z0-9_.-]+|\[[0-9a-f:]+\])$/.test(token) ? token : null
  } catch {
    return null
  }
}

/**
 * One BTCTX_ALLOWED_HOSTS entry in ASCII or canonical bracketed IPv6.
 * Omits implicit loopback names and unusable hostnames.
 */
export function normalizeHostname(raw: string): string | null {
  const trimmed = raw.trim().replace(/\.+$/, '')
  if (!trimmed) return null
  const token = parseHostnameToken(trimmed)
  if (!token) {
    logDroppedHostnameOnce(trimmed)
    return null
  }
  return LOCAL_NAMES.has(token) ? null : token
}

/**
 * Sorted, deduplicated comma-separated BTCTX_ALLOWED_HOSTS value from the
 * enabled addresses of the service's Web UI binding. Returns an empty string
 * when no non-local address is present so the app leaves the check off instead
 * of shutting the owner out.
 */
export function allowedHostsFromHost(
  host: HostForAllowedHosts,
  internalPort: number,
  interfaceId: string,
): string {
  const binding = host?.bindings?.[internalPort]
  const entries =
    binding?.interfaces?.[interfaceId]?.addressInfo?.hostnames ??
    binding?.addresses?.effective ??
    []
  const names = new Set<string>()
  for (const entry of entries) {
    const normalized = normalizeHostname(entry.hostname)
    if (normalized) names.add(normalized)
  }
  return [...names].sort().join(',')
}

/**
 * Builds the BTCTX_ALLOWED_HOSTS env fragment for the service subcontainer:
 * returns { BTCTX_ALLOWED_HOSTS } when non-empty, or {} so an empty list
 * leaves the setting unset. A value that is no string (the SDK's const()
 * resolves undefined once its context has been left) is no list at all:
 * the setting stays unset without throwing, and the log says so.
 */
export function allowedHostsEnv(
  allowedHosts: string | undefined,
): { BTCTX_ALLOWED_HOSTS: string } | Record<string, never> {
  if (typeof allowedHosts !== 'string') {
    console.warn(
      'BTCTX_ALLOWED_HOSTS: no address list from StartOS: the address check is off',
    )
    return {}
  }
  const value = allowedHosts.trim()
  return value ? { BTCTX_ALLOWED_HOSTS: value } : {}
}
