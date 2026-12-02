# Dashboard Shell

## Route and access

- The operations workspace starts at `/dashboard` inside the same Next.js application as the public travel website.
- The public navigation does not advertise an admin login entry.
- A dedicated authentication route will be added with the identity module; hiding its URL is not a security control.
- All protected data and mutations must be authorized by the backend. Frontend route guards are user-experience controls only.

## Layout

The dashboard shell owns the responsive workspace navigation, account area, and content frame. Feature pages are organized under the dashboard route and keep their domain UI in feature components as they grow.

## Data integrity

The first dashboard view intentionally displays placeholders instead of invented totals or sample customer records. Replace each placeholder only when its corresponding API contract and authorization rules are implemented.
