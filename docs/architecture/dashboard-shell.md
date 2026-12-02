# Dashboard Shell

## Route and access

- The operations workspace starts at `/dashboard` in the same Next.js application as the public travel website.
- Public navigation does not advertise an admin login entry.
- A dedicated authentication route will be added with the identity module; hiding a URL is not a security control.
- Backend authorization is required for every protected resource and mutation. Frontend route guards are user-experience controls only.

## Layout

The dashboard shell owns responsive workspace navigation, the account area, and the content frame. Feature pages live under the dashboard route and move into domain feature components as they grow.

## Data integrity

The initial overview intentionally displays placeholders instead of invented totals or customer records. Replace each placeholder only after its API contract and authorization rules are implemented.
