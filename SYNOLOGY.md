# Synology Deployment

`portfolio.kankala.net` is deployed as a separate container from `kankala.net`.

## Container

```text
Image: ghcr.io/kankala/portfolio-kankalanet:latest
Port: 3001:80
```

## Container Manager Project

Use [`synology-project.yml`](./synology-project.yml) when running the main site and portfolio site together in one Synology Container Manager Project.

```text
kankala.net           -> 3000:80 -> ghcr.io/kankala/kankalanet:latest
portfolio.kankala.net -> 3001:80 -> ghcr.io/kankala/portfolio-kankalanet:latest
```

## Reverse Proxy

```text
https://portfolio.kankala.net -> http://127.0.0.1:3001
```

The image is intended to be public on GHCR and published for both `linux/amd64` and `linux/arm64`.
