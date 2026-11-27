# BAFU Geodaten

This fork shows the BAFU Portolan catalog by default, in the Swiss federal look. It is based on
Portolan Browser 0.2.0.

## What differs from Portolan Browser

- **Catalog.** The BAFU catalog is the default. Any other catalog opens by URL (see below). No data source picker (`config.js`).
- **Title and languages.** "BAFU Geodaten", `de-CH`, `fr-CH`, `it-CH` and `en` (`config.js`).
- **Basemaps.** swisstopo vector tile styles.
- **Theme.** Palette of [swiss/designsystem](https://github.com/swiss/designsystem) and self-hosted Noto Sans (`src/theme/`).
- **Federal logo.** Unmodified `BundLogo.svg` from the design system (`src/components/BundLogo.vue`).
- **Footer.** Contact, legal link and build info in four languages (`src/components/BafuFooter.vue`). The version is the commit hash, set at build time in `vite.config.js`.
- **Deployment.** GitHub Pages workflow (`.github/workflows/deploy-demo.yml`).

## Open any catalog by URL

`allowExternalAccess` is `true`, as in the original Portolan Browser. Append the catalog URL
without `https://` to `#/external/`:

```text
https://<site>/#/external/host.example/path/catalog.json
https://<site>/#/external/http:/localhost:8082/catalog.json   (plain http needs the prefix)
```

The server must allow CORS. `allowedDomains` only controls which hosts receive credentials,
so external catalogs need no entry.

## Switch the default catalog

Set `catalogUrl` in `config.js`, or `SB_catalogUrl` for a build.

## Deploy to GitHub Pages

In the repository settings, set **Pages > Source** to **GitHub Actions**. A push to `main` builds
and publishes the site. The workflow sets `SB_pathPrefix` to `/<repository name>/`.

## Open points before production

- **Federal logo.** The Federal Chancellery CD rules apply. BAFU communication must approve the
  header and footer text.
- **Basemap terms.** `basemap` and `imagerybasemap` need permission for commercial use. Confirm
  with swisstopo. `lightbasemap` is open with a source reference.
- **Basemap check.** Confirm in a browser that labels render. A style without `glyphs` draws no text.
- **CORS.** The catalog bucket must allow range requests from the site origin.
- **Map colors.** Data layers still use the upstream blue `#4163cc` in `StacMapLayer.js`.
