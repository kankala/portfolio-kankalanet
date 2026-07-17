# portfolio-kankalanet

`portfolio.kankala.net` portfolio site.

This repository contains a static React portfolio site for Park Minjae. It is separate from the main `kankala.net` homepage and provides more detailed public-safe career, project, and technical skill information.

## Site

- Portfolio: <https://portfolio.kankala.net>
- Main site: <https://kankala.net>
- GitHub: <https://github.com/kankala>

## Stack

- Vite
- React
- TypeScript 7 (`typescript@next`)
- `vite-plugin-svgr`
- nginx for production static serving
- Docker / Podman compatible container image
- GitHub Actions for GHCR image publishing

## Local Development

Use Node 22 for parity with the production Docker build stage.

```bash
nvm use 22
npm install
npm run dev -- --port 3001
```

Local preview:

```text
http://localhost:3001
```

## Build

```bash
npm run build
```

The build command runs TypeScript checking, creates the static output, prerenders the portfolio content into `dist/index.html`, and validates SEO metadata and crawler files.

The production nginx image can be checked with:

```bash
SMOKE_URL=http://127.0.0.1:3011/ npm run test:server
```

The smoke test verifies the prerendered home page, security headers, crawler files, favicon response, and real 404 handling.

## Container

Build the production image:

```bash
podman build -t ghcr.io/kankala/portfolio-kankalanet:local .
```

Run locally:

```bash
podman run --rm -p 3001:80 ghcr.io/kankala/portfolio-kankalanet:local
```

## Deployment

On push to `main`, GitHub Actions builds the Docker image and pushes it to GHCR:

```text
ghcr.io/kankala/portfolio-kankalanet:latest
ghcr.io/kankala/portfolio-kankalanet:<commit-sha>
```

Expected Synology mapping:

```text
portfolio.kankala.net -> localhost:3001 -> container:80
```

For Synology deployment notes, including the combined Container Manager Project file for `kankala.net` and `portfolio.kankala.net`, see [`SYNOLOGY.md`](./SYNOLOGY.md) and [`synology-project.yml`](./synology-project.yml).

## Content Policy

The site intentionally exposes only public professional information.

Do not commit or publish:

- Phone numbers
- Home addresses
- Birth date or age
- Salary information
- Personal identification data
- Original resume files unless explicitly intended for public release
