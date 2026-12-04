# Travel Asset Library (Frontend)

This folder contains the frontend-side copy of the reusable, brand-neutral travel media catalogue maintained by ZiroCraft.

## Ownership and boundaries

- The upstream research and source-of-truth collection is maintained in the private `Youuzzi/official` repository under `assets/travel/`.
- Frontend image files are copied to `public/images/travel/` so Next.js can serve them locally and Codex can inspect/use them in the frontend project.
- Mountain research JSON is copied to `src/data/travel/mountains/`.
- The source manifest and source register are copied here for attribution and license review.
- These are shared destination/editorial assets. They are not proof that NUN ADVENTURE offers a trip, that a route is currently open, or that a destination is operationally ready.
- Tenant-specific branding, trip products, departures, schedules, prices, guides, capacity, booking rules, and availability must remain tenant-owned/backend data.

## Sync from the upstream repository

From the frontend repository root in PowerShell:

```powershell
.scriptsSync-TravelAssets.ps1 -SourceRepoPath "C:\Users\HP\Documents\official"
```

If the upstream checkout is in a different location, replace the path. The script copies only image files from the curated travel asset folders and mirrors mountain JSON metadata plus the CSV/source documentation. It does not download new files from the internet or modify the upstream repository.

## Frontend usage

Use public paths, not filesystem paths:

```tsx
<Image
  src="/images/travel/destinations/rinjani/rinjani-summit-crater-panorama.jpg"
  alt="Panorama kawah dan kaldera Gunung Rinjani"
  width={1600}
  height={900}
/>
```

For a CSS background, use the same `/images/travel/...` URL. Keep attribution and license details in `docs/travel-assets/asset-manifest.csv`; do not strip or rewrite attribution metadata.

## Asset approval

The manifest's `status` is a research/download status, not a publication approval. Before public production use, visually inspect each original and verify exact subject, creator, source page, license, attribution, dimensions, and any ShareAlike obligations. Rows marked `needs-review` must not be treated as cleared assets. Do not use generic/editorial images to imply a specific destination, route, service, staff member, or customer experience.
