# Zenbytes local setup (Windows PowerShell)
# Requires: Docker Desktop running, Node 20+, pnpm via npx

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot\..

Write-Host "==> Checking Docker..." -ForegroundColor Cyan
docker info *> $null
if ($LASTEXITCODE -ne 0) {
  Write-Host ""
  Write-Host "ERROR: Docker no esta corriendo." -ForegroundColor Red
  Write-Host "Abre Docker Desktop en Windows, espera a que diga 'Running', y vuelve a ejecutar este script."
  Write-Host ""
  exit 1
}

Write-Host "==> Starting PostgreSQL..." -ForegroundColor Cyan
docker compose up -d postgres

Write-Host "==> Waiting for Postgres (15s)..." -ForegroundColor Cyan
Start-Sleep -Seconds 15

Write-Host "==> Prisma db push..." -ForegroundColor Cyan
npx pnpm@9.15.0 db:push

Write-Host "==> Seeding database..." -ForegroundColor Cyan
npx pnpm@9.15.0 db:seed

Write-Host ""
Write-Host "Listo. Inicia la app con:" -ForegroundColor Green
Write-Host "  npx pnpm@9.15.0 dev"
Write-Host ""
Write-Host "  Web:     http://localhost:3000"
Write-Host "  API:     http://localhost:3001/api"
Write-Host "  Swagger: http://localhost:3001/api/docs"
Write-Host "  Login:   admin@zenbytes.com / admin123"
