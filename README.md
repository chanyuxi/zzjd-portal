# ZZJD Portal

Node.js 22.20.0 · pnpm 12.14.0

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## Deploy

Push to `prod` to run `pnpm check` and [deploy](.github/workflows/deploy.yml) over SSH.

- Server — Docker Compose, ports 80/443, `DOMAIN=zzjd.chanyuxi.top` in `/opt/zzjd-portal/.env`.
- GitHub `production` secrets — `DEPLOY_HOST`, `DEPLOY_USER`, `DEPLOY_SSH_KEY`, `DEPLOY_KNOWN_HOSTS`, optional `DEPLOY_PORT` (default 22).
