# Public Website Shell

## Route ownership

The public website uses the Next.js `(public)` route group. The route group does not add a URL segment. The operations dashboard remains under `/dashboard` and does not inherit the public navigation or footer.

## Content policy

Destination names, package details, schedules, quotas, and prices must come from confirmed client content or backend API responses. Until the catalogue API is available, public listing pages show an explicit empty state rather than invented offers or prices.

## Navigation

The public navigation links to destinations, packages, and informational sections. It intentionally does not expose an admin login link. Dashboard access will be handled by a dedicated authentication flow and backend authorization.
