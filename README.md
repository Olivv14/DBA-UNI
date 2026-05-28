# Zenbytes ERP

Enterprise electronics operations platform — inventory, repairs, sales, suppliers, employees, and financial analytics.

## Stack

- **Monorepo:** pnpm + Turborepo
- **Web:** Next.js 15, TanStack Query, Zustand, Tailwind v4
- **API:** NestJS, JWT auth, Swagger at `/api/docs`
- **DB:** PostgreSQL + Prisma

## Prerequisites (Windows)

1. **Node.js 20+**
2. **Docker Desktop** — must be **running** before `docker compose` (open Docker Desktop manually and wait until it says "Running").
3. Use **PowerShell** from `D:\DBA`.

> This project uses **PostgreSQL** (not MySQL). Do not point `DATABASE_URL` at MySQL.

## Quick start (PowerShell)

```powershell
cd D:\DBA

# 1. Install dependencies
npx pnpm@9.15.0 install

# 2. Environment (if missing)
Copy-Item .env.example .env
Copy-Item .env packages\db\.env
# Edit packages\db\.env if you change DATABASE_URL in root .env

# 3. Start PostgreSQL (Docker Desktop must be running)
docker compose up -d postgres

# 4. Wait until Postgres is healthy (~10s), then:
npx pnpm@9.15.0 db:push
npx pnpm@9.15.0 db:seed

# 5. Run API + Web
npx pnpm@9.15.0 dev
```

- **Web:** http://localhost:3000
- **API:** http://localhost:3001/api
- **Swagger:** http://localhost:3001/api/docs
- **Login:** `admin@zenbytes.com` / `admin123`

## Troubleshooting

| Error | Fix |
|-------|-----|
| `docker_engine: The system cannot find the file specified` | Open **Docker Desktop** and retry. |
| `Environment variable not found: DATABASE_URL` | Ensure `packages\db\.env` exists with `DATABASE_URL` (copy from root `.env`). |
| Port 5432 in use | Stop local PostgreSQL/MySQL on 5432 or change the host port in `docker-compose.yml`. |

## Modules

| Module | Route |
|--------|-------|
| Dashboard | `/dashboard` |
| Inventory | `/inventory` |
| Product detail | `/inventory/[id]` |
| Repairs | `/repairs` |
| Sales | `/sales` |
| Suppliers | `/suppliers` |
| Employees | `/employees` |
| Financials | `/financials` |

Press **Ctrl+K** for the command palette.
