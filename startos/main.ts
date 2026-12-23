import { healthFns } from '@start9labs/start-sdk'
import { allowedHostsEnv, allowedHostsFromHost } from './allowedHosts'
import { i18n } from './i18n'
import { hostId, webUiInterfaceId } from './interfaces'
import { currentChoice, priceEnv } from './priceSource'
import { sdk } from './sdk'
import { appEnv, mainMounts, uiPort } from './utils'

/** GET /api/health: 200 only when the database answers at the current schema. */
async function appHealth(): Promise<healthFns.HealthCheckResult> {
  let res: Response
  try {
    res = await fetch(`http://127.0.0.1:${uiPort}/api/health`, {
      signal: AbortSignal.timeout(5000),
    })
  } catch {
    return { result: 'failure', message: i18n('BitcoinTX is not responding') }
  }
  if (res.ok) return { result: 'success', message: i18n('BitcoinTX is ready') }
  const body = (await res.json().catch(() => ({}))) as { detail?: string }
  return {
    result: 'failure',
    message: i18n('The database is not ready: ${detail}', {
      detail: body.detail ?? `HTTP ${res.status}`,
    }),
  }
}

export const main = sdk.setupMain(async ({ effects }) => {
  console.info(i18n('Starting BitcoinTX'))

  // The Price Source & Privacy choice, the bridge addresses of Mempool and
  // Tor, and the hostnames enabled on BitcoinTX's own StartOS interface: a
  // change to any of the three restarts the service with the new settings
  // (mapping hostnames to a sorted comma-joined string restarts only when the
  // enabled names change, and an empty result leaves BTCTX_ALLOWED_HOSTS
  // unset).
  const allowedHosts = await sdk.host
    .getOwn(effects, hostId, (host) =>
      allowedHostsFromHost(host, uiPort, webUiInterfaceId),
    )
    .const()
  const env = {
    ...appEnv,
    ...(await priceEnv(effects, await currentChoice(effects, true), true)),
    ...allowedHostsEnv(allowedHosts),
  }

  const app = sdk.SubContainer.of(
    effects,
    { imageId: 'main' },
    mainMounts(),
    'btctx',
  )

  return (
    sdk.Daemons.of(effects)
      // Both steps run the image's own start-up script, docker-entrypoint.sh
      // (main.md, "Using Upstream Entrypoint"), as root, the image's user: it
      // gives /data to btctx only when something in it isn't btctx's (volumes
      // from before 1.2.9 are root's), then runs the command as btctx keeping
      // only the right to open port 80, which an ordinary user may not in
      // StartOS's container (net.ipv4.ip_unprivileged_port_start is 1024).
      // First the schema upgrade (with a copy of the database in
      // /data/backups first), as its own step, before the web server.
      .addOneshot('migrate', {
        subcontainer: app,
        exec: {
          command: sdk.useEntrypoint([
            'python',
            '-m',
            'backend.cli',
            'migrate',
          ]),
          env,
        },
        requires: [],
      })
      .addDaemon('webui', {
        subcontainer: app,
        // The image's CMD (the Dockerfile): the web server on port 80
        exec: { command: sdk.useEntrypoint(), env },
        ready: {
          display: i18n('Web Interface'),
          gracePeriod: 30_000,
          fn: appHealth,
        },
        requires: ['migrate'],
      })
  )
})
