---
title: Self-Hosting with Docker & Dokploy
description: Deploy MinimDev web portals and .NET 10 Clean Architecture APIs on self-hosted Dokploy servers with zero-downtime healthchecks and edge caching.
section: Deployment
order: 6
updatedAt: "2026-03-14"
---

## Why Dokploy for Self-Hosted Engineering Teams

**Dokploy** combines Docker Engine, Traefik automatic TLS (Let's Encrypt), Git webhook deployments, and resource monitoring on your own VPS without cloud vendor lock-in. Pairing Dokploy with multi-stage Alpine or Chiseled Docker images gives predictable monthly costs and sub-second container rollouts.

## Recommended Production Topology

Place **Cloudflare** in front of your Dokploy Traefik reverse proxy to absorb static asset and documentation reads globally while keeping your origin VPS lightweight:

| Layer | Component | Purpose |
| --- | --- | --- |
| Edge CDN | Cloudflare Proxy (Brotli + WAF) | Serves `/_next/static/*` (`immutable`) & SWR-cached docs globally |
| Reverse Proxy | Traefik (Built into Dokploy) | Automatic Let's Encrypt SSL, gzip/brotli, zero-downtime routing |
| Web / API Tier | Multi-Stage Standalone Container | Stateless Node 22 Alpine or .NET 10 Chiseled image (~150MB) |
| Data / Cache | Redis & SQL Server / PostgreSQL | Optional shared cache & persistent state as traffic grows |

## Multi-Stage Dockerfile Best Practices

Build using Next.js `output: 'standalone'` (for web portals) or `dotnet publish` (for .NET 10 APIs) and run under a **non-root user** with an explicit `HEALTHCHECK`:

```dockerfile
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/api/health || exit 1
```

In Dokploy, set the application's **Health Check Path** to `/api/health` (or `/health` for .NET APIs). Traefik will wait until the new container reports `200 OK` before draining connections from the previous replica.

## Environment Variables & Rate-Limit Safety

Configure secrets in Dokploy's **Environment** tab rather than baking them into images:

- `APP_URL`: Your canonical domain (e.g., `https://minimdev.com`)
- `GITHUB_TOKEN`: Optional read-only GitHub token to raise live stats API quota from `60/hr` to `5,000/hr`

## Scaling Playbook

1. **0 to 100k visits/month**: A single **2 vCPU / 4 GB RAM** VPS runs Dokploy, Traefik, and the MinimDev portal comfortably (~120 MB RAM idle for the web container).
2. **Traffic spikes & multi-product growth**: Increase Dokploy replicas to `2–3` (possible immediately because the portal is stateless) and attach **Redis** for shared cross-replica caching.
3. **Observability without bloat**: Deploy self-hosted **Umami** on the same Dokploy host for privacy-friendly traffic analytics and connect `.NET 10` services to an OTLP collector.
