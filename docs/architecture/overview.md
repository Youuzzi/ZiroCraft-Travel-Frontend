# Frontend Architecture Overview

## Application shape

One Next.js application serves the public travel website and authenticated operations dashboard. CMS, booking operations, trip management, and Finance Lite are feature areas within the same frontend—not separate products or deployments.

## Structure

- `src/app`: route composition and layouts only.
- `src/features`: feature-specific UI, hooks, schemas, and view models.
- `src/components`: reusable design-system and application components.
- `src/lib`: infrastructure helpers such as API client and formatting.
- `src/config`: navigation and runtime-safe configuration.

Feature code should remain close to its domain. Avoid turning `components/` into a dumping ground for business-specific UI.

## Route direction

- Public: home, destinations, packages, schedules, booking flow, and informational pages.
- Authentication: dedicated sign-in route; no admin login link in the public navigation by default.
- Dashboard: overview, content, packages, schedules, bookings, customers, trips, finance, reports, and settings.

The dashboard URL is not a security boundary. The backend must enforce authentication and permissions for every protected operation.

## Integration

The backend REST API is the source of truth for business rules. Frontend validation improves usability but never replaces server-side validation. API contracts should be documented and versioned before feature integration.
