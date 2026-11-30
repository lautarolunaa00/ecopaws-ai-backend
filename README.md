# EcoPaws AI — Backend

API REST para adopción, tránsito y donaciones a refugios de animales.

## Levantar en local

```bash
pnpm install
cp .env.example .env   # Windows: Copy-Item .env.example .env
pnpm dev
```

Completar todas las variables del `.env` antes de correr. Verificar con `GET /api/health`.

## Ramas

- `main` — versión estable
- `develop` — integración del equipo
- `feature/*` — una por funcionalidad, siempre desde `develop`
