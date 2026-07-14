# Weather AI Dashboard

A weather dashboard built with Next.js. It lets users search for any location, view current conditions and forecasts, and save favorite locations for quick access.

## Features

- **Location search** — search any city or place, backed by an OpenStreetMap Nominatim proxy.
- **Auto-detected location** — resolves the visitor's current location server-side via IP geolocation.
- **Current conditions & forecast** — temperature, conditions, and multi-day forecast charts.
- **Favorites** — save and revisit locations.
- **Dashboard** — chart-driven view of weather trends over time.

## Tech Stack

- [Next.js](https://nextjs.org) 16 (App Router) with React 19
- [TanStack Query](https://tanstack.com/query) for data fetching and caching
- [Tailwind CSS](https://tailwindcss.com) v4 with [shadcn/ui](https://ui.shadcn.com) components
- [Recharts](https://recharts.org) for data visualization
- [Zod](https://zod.dev) for schema validation
- [Bun](https://bun.sh) as the package manager and runtime

## Prerequisites

- [Bun](https://bun.sh) installed (`curl -fsSL https://bun.sh/install | bash`)
- A Weather AI API key (used for the current conditions/forecast endpoint)

## Getting Started

### 1. Install dependencies

```bash
bun install
```

### 2. Configure environment variables

Copy the example env file and fill in your API credentials:

```bash
cp .env.example .env
```

| Variable | Description |
| --- | --- |
| `WEATHER_API_KEY` | API key for the weather data provider. Read only on the server — never exposed to the browser. |
| `WEATHER_API_URL` | Base URL of the weather API (defaults to `https://api.weather-ai.co/v1`). |

> All calls to the weather API go through this app's own `/api/weather` and `/api/weather-geo` route handlers, which attach the API key server-side. The browser never sees it.

### 3. Run the development server

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the app. Pages auto-update as you edit files.

## Available Scripts

| Command | Description |
| --- | --- |
| `bun dev` | Start the development server |
| `bun run build` | Build the app for production |
| `bun start` | Start the production server (requires a build first) |
| `bun run lint` | Run ESLint |

## Project Structure

```
app/                  App Router pages and API routes
  api/geocode/        Location search proxy (Nominatim)
  api/weather/        Weather data proxy (current + forecast)
  api/weather-geo/    IP-based geolocation + weather proxy
  dashboard/          Dashboard page
components/           Shared UI, layout, and shadcn/ui primitives
features/             Feature modules (weather, search, favorites, charts, dashboard, landing)
hooks/                Shared React hooks
lib/                  Shared utilities
providers/            App-wide context providers
types/                Shared TypeScript types
```

Each folder under `features/` is self-contained, grouping its own components, hooks, schemas, types, and API calls.

## Notes

> [!IMPORTANT]
> This project runs on a customized version of Next.js with breaking changes from the version most tooling and training data expect. Consult the docs in `node_modules/next/dist/docs/` before relying on familiar Next.js conventions.

## Deployment

Build and start the production server with:

```bash
bun run build
bun start
```

Refer to the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for platform-specific guidance.
