# Updating

## Determining the upstream version

The upstream is the BitcoinTX app, released from DigiMonk73/BTCTX-MCP as
`vX.Y.Z` together with its image `ghcr.io/digimonk73/btctx-mcp:vX.Y.Z`:

```sh
gh release list -R DigiMonk73/BTCTX-MCP --exclude-pre-releases --limit 5
```

Take the newest `vX.Y.Z`: never a pre-release (`vX.Y.Z-alpha.N`,
`-beta.N`), and a `vX.Y.Z-N` is a package-only revision of app `X.Y.Z`.

The current pin is `images.main.source.dockerTag` in
`startos/manifest/index.ts` (`ghcr.io/digimonk73/btctx-mcp:v<version>`; in
this repository the image's digest may follow it, next section).

## Applying the bump

The bump rides in each app release's version pull request into BTCTX-MCP's
`develop`:

- Bump `dockerTag` in `startos/manifest/index.ts` to
  `ghcr.io/digimonk73/btctx-mcp:v<new version>`: the tag alone.
- The digest beside it (`…:v<version>@sha256:<digest>`, the image's
  manifest list) is in this repository's copy only, and is never typed:
  BTCTX-MCP's `scripts/sync-startos-mirror.sh` looks it up in the registry
  and writes it when a version first comes here, and stops if it can't or
  if the registry gives another digest than this repository has for the
  tag (BTCTX-MCP's `docs/STARTOS-PACKAGE.md`, "The image's digest").
- Bump the package version to `<new version>:0` as Start9's
  [Versions](https://docs.start9.com/packaging/versions.html) page says:
  its `<upstream>` is always the app's `VERSION`, so the two move together
  (BTCTX-MCP's `docs/STARTOS-PACKAGE.md`, "The package version").
