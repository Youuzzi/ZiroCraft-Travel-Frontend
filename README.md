# ZiroCraft Travel — Frontend

Next.js application for the public travel website and the internal operations dashboard.

## Stack

- Node.js 22+
- Next.js and React
- TypeScript
- Tailwind CSS
- Lucide icons

## Local development

1. Install Node.js 22+.
2. Copy the environment template:

   ```bash
   cp .env.example .env.local
   ```

   On Windows PowerShell:

   ```powershell
   Copy-Item .env.example .env.local
   ```

3. Install dependencies and start the development server:

   ```bash
   npm install
   npm run dev
   ```

Open `http://localhost:3000`. Configure `NEXT_PUBLIC_API_BASE_URL` to point to the backend API base path.

## Application areas

- Public website: `/`, `/destinations`, and `/packages`.
- Operations dashboard: `/dashboard` and its feature routes.

The dashboard is currently a UI foundation; authentication and protected data access are not yet implemented. The public catalogue intentionally shows empty states until destinations, packages, schedules, prices, and quotas are confirmed and supplied by the backend.

## Verification

```bash
npm run lint
npm run format:check
npm run typecheck
npm run build
```

The public website, CMS, booking operations, and Finance Lite remain one Next.js application organized by route and feature boundaries.

## Travel media and destination reference data

The curated, reusable ZiroCraft travel asset library can be synchronized from the upstream `Youuzzi/official` checkout into this frontend repository:

```powershell
.\scripts\Sync-TravelAssets.ps1 -SourceRepoPath "C:\Users\HP\Documents\official"
```

The script copies licensed image candidates into `public/images/travel/`, mountain research JSON into `src/data/travel/mountains/`, and attribution/source records into `docs/travel-assets/`. See [Travel Asset Library](docs/travel-assets/README.md) for usage and licensing rules. The upstream repository remains the source of truth; tenant-specific trip inventory and commercial data do not belong in this shared media catalogue.
