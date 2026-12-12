# Infrastructure Plan (v0.1)

## Decision
One EU VPS with a static IPv4 address is the project's data backbone. Vercel (free) serves the web app only.
Prices and plan names below are **[Guessing]** until checked on the provider's site on the day of purchase. **The founder buys; nothing is purchased by the assistant.**

## Sizing
| Workload | RAM need | When |
|---|---|---|
| PostGIS (Paphos sample → all Cyprus parcels) | 1–3 GB | Phase 2 |
| Python ingestion jobs (DLS, GTFS, OSM import) | 0.5–1 GB peaks | Phase 2–5 |
| osm2pgsql import of Cyprus extract | ~1–2 GB peak | Phase 5 |
| ML training (CatBoost on ≤100k rows) | 1–2 GB | Phase 7 |
| Routing engine (OSRM/Valhalla, Cyprus only) | 1–2 GB | Phase 5+ (optional) |

**Recommendation:** 4 GB RAM / 2 vCPU / ≥40 GB SSD to start; upgrade to 8 GB when routing + ML run together. A 1–2 GB "€5" box will run out of memory once PostGIS and imports overlap.

Candidate providers (EU data centres, static IPv4 included, hourly billing): Hetzner Cloud, OVHcloud, Contabo, Scaleway. Choose an EU location (GDPR; low latency to Cyprus is not important for batch jobs).

## Other uses on the same VPS — rules
Allowed and sensible: database, cron jobs, backups, routing engine, internal admin tools, staging API, your own unrelated low-traffic projects.

Keep OFF this VPS's IP:
- **Scraping of listing portals** (run those through Apify or another egress). If a portal or abuse list flags the IP, the DLS whitelist IP is damaged.
- Anything public-facing and untrusted (open file shares, game servers, mail servers) — it widens the attack surface on the box holding the database.
- Heavy unrelated workloads that could starve the database.

## Security baseline
- SSH keys only, password login disabled, non-root user, `ufw` allow 22/443 only.
- PostgreSQL bound to localhost; Vercel reaches data through a small authenticated API (or an SSH-tunnelled connection), never a public 5432.
- Secrets in `/etc/cpi/*.env` (chmod 600), never in git.
- Unattended security upgrades; fail2ban.
- Nightly `pg_dump` → off-box storage (provider snapshot or object storage); test a restore monthly. Required before any migration (project rule).

## DLS-specific
- Send DLS the VPS IPv4 once provisioned. Keep the IP stable: do not delete/recreate the server (a new server = new IP = new DLS request). Most providers let you keep a "primary IP" or floating IP independent of the server — use one.
- All DLS requests go out from this IP only, rate-limited, logged in `ops.data_import_logs`.

## Setup order (after purchase)
1. Create server (Ubuntu LTS), attach a persistent primary IPv4.
2. Harden (baseline above).
3. Install Docker; run PostGIS (`postgis/postgis`) with a named volume.
4. Email IP to DLS; wait for confirmation.
5. Run `scripts/dls_discover.py --summary`; send output to the assistant.
