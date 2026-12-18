# Dashboard Shell

## Route and access

- The operations workspace starts at `/dashboard` in the same Next.js application as the public travel website.
- Public navigation does not advertise an admin login entry. Staff sign in through `/login`.
- The dashboard layout checks the backend session through `GET /auth/me` before rendering and redirects unauthenticated sessions to `/login`.
- This frontend check is a user-experience control only. Backend authorization is required for every protected resource and mutation; hiding a URL or guarding a page is not a security boundary.

## Layout

The dashboard shell owns responsive workspace navigation, the account area, and the content frame. Feature pages live under the dashboard route and move into domain feature components as they grow.

## Data integrity

The initial overview intentionally displays placeholders instead of invented totals or customer records. Replace each placeholder only after its API contract and authorization rules are implemented.
