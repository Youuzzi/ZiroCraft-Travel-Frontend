# NUN ADVENTURE platform architecture and route plan

> **Status dokumen:** Matriks implementasi di bawah merupakan snapshot lama. Untuk kondisi aktual,
> konflik keputusan, kontrak yang tersedia, dan urutan kerja V1, gunakan
> [audit-v1.md](./audit-v1.md). Jangan memakai snapshot lama sebagai bukti bahwa konten contoh atau
> operasi bisnis telah dikonfirmasi.

This document records the current frontend and target product routes without assuming that a
planned domain or API already exists. NUN ADVENTURE is the public brand. The existing Premium
Adventure Editorial tokens and public-site work remain the visual foundation.

## Current implementation

| Area                | Source state                                                                                             | Product readiness                                                                                                                                                                                                                                                                                                               |
| ------------------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Public home         | `/`                                                                                                      | Editorial home with verified brand, locally sourced editorial photos, and links to the current catalog and the three distinct package pathways. No trip claims or customer proof.                                                                                                                                               |
| Destinations        | `/destinations`, `/destinations/[slug]`                                                                  | Searchable destination catalog. Detail pages contain route-specific editorial content, package tiers, meeting-point price tables, itineraries, preparation, and FAQ. Ranu Kumbolo's first price ladder is based on published market comparisons documented in `market-price-benchmarks.md`; supplier costs and margin still need business review. |
| Packages            | `/packages`, `/packages/open-trip/camping`, `/packages/open-trip/one-day-trip`, `/packages/private-trip` | Catalog and package detail pages read consistent offers from destination records through the package adapter. Current offers cover the five existing destinations. Schedules and availability are confirmed with the travel team. One Day Trip and Private Trip need destination-specific offers before being listed as catalog inventory. |
| Team                | `/team`, `/team/[slug]`                                                                                  | Searchable, filterable fictional SAMPLE profiles with separate organization roles, operational roles, and skills. No verified NUN ADVENTURE profiles.                                                                                                                                                                           |
| Supporting content  | `/about`, `/contact`, `/faq`, `/gallery`, `/blog`, `/blog/[slug]`, `/private-trip/request`               | About and FAQ explain the travel products; contact and private-trip pages prepare a message for WhatsApp only after the visitor chooses to send it. The site does not persist inquiry form data. The blog contains evergreen planning guidance. Gallery uses destination-relevant editorial photography, not NUN trip documentation. |
| Supporting services | `/rental`, `/transport`, `/merchandise`, `/partnership`                                                  | Editorial service inquiry pages with contextual contact messages. Service inventory, pricing, and availability remain unconfirmed.                                                                                                                                                                                              |
| Policy information  | `/terms`, `/privacy`, `/refund`                                                                          | Public terms, privacy, and cancellation/refund pages now describe price offers, confirmation, data flow, retention, participant cancellations, operator cancellations, route closures, and refund timing. Supporting legal sources and policy rationale are recorded in `policy-basis.md`. |
| Booking and inquiries | `/booking`, `/booking/[reference]`, `/check-order`                                                     | Package detail directs customers to an inquiry with package context. Booking routes remain prepared for the verified backend contract; there is no KTP upload. A reservation or payment is not shown as confirmed until a persistent booking/payment service exists.                                                                                       |
| Dashboard           | `/dashboard` and `/dashboard/[section]`                                                                  | Responsive unauthenticated preview. Package, destination, team, and article rows share public mock providers; booking/customer rows are synthetic and filtered locally. Schedule, trip operations, and finance remain empty. No mutations or real access control.                                                               |
| API access          | `src/lib/data-provider.ts`, feature repositories                                                         | Central mock/API provider factory for destinations, packages, team, and blog. API adapters wait for verified OpenAPI operations; no endpoint is guessed.                                                                                                                                                                        |

Published market comparisons and the initial NUN price ladder are documented in
`market-price-benchmarks.md`. This reasoned starting offer still needs validation against NUN's
actual supplier, transport, guide, permit, tax, and margin inputs. Departure dates, capacity, and
availability must come from managed departure records rather than market comparisons. Separate P1
implementation and P1.5 audit documents were not present in this checkout; this
roadmap is the available audit record. The sibling `ZiroCraft-Travel-Backend` repository was
inspected read-only. It currently registers `GET /api/v1/health`; generated OpenAPI is exposed at
`/api/docs-json` outside production, but there are no travel, booking, team, or content operations
or DTOs to integrate yet. Prisma currently contains user/session/auth-event persistence only.

`/destinations` and `/packages` remain canonical catalog routes. The `/about` route continues to
anchor to the homepage introduction. Booking and private-request flows are demos only. Dashboard
paths remain unchanged and show preview content rather than operational data.

## Reference review: Tiga Dewa Adventure

Reviewed the reference homepage, trip catalog, indexed product-detail material for Sumbing, Cikuray,
Ungaran, Argopuro and One Day Trip Papandayan, team page, About, gallery, blog, rental, merchandise,
transportation, collaboration, and legal pages. Useful product patterns are:

- Catalog discovery combines search with trip category, destination, weekday/weekend, month, and
  difficulty filters; trip cards present category, duration, location, difficulty, and price only
  when data is available.
- Product detail is a structured decision page: overview and gallery; selectable package tiers;
  meeting-point-specific price and itinerary; day-by-day schedule; required equipment; add-ons;
  departure dates, capacity and booking summary.
- One Day Trip detail distinguishes no-overnight travel and shows time-based itinerary, mandatory
  preparation, cutoff-sensitive schedule, meeting points and add-ons. NUN ADVENTURE must provide its
  own verified difficulty, safety plan and operational suitability before publishing a One Day Trip.
- Team discovery filters by Guide, Assistant, Porter, Documenter, and Admin and links to profiles.
  NUN ADVENTURE's model keeps organizational positions, operational roles, and skills separate so a
  person can hold several of each; no reference member data is reused.
- The broader information architecture includes owned gallery/editorial content, FAQ/contact,
  rental, merchandise, transport, collaboration, order lookup, and legal policies. These are
  potential product areas, not evidence that NUN ADVENTURE currently offers them.

The reference homepage, catalog, and indexed detail pages for Sumbing and One Day Trip Papandayan
exposed itinerary, meeting point pricing, mandatory equipment, optional add-ons, and booking summary
patterns. The team listing exposed role filters and profile cards. The requested Ranukumbolo
private-trip URL and standalone FAQ/contact/order pages could not be fetched. This was a content
review; no reference booking transaction was performed. Reference materials inform information
depth only; no visual identity, copy, photography, prices, team data, or business claims are copied.

## Target route migration

| Target                                             | State and migration rule                                                                                                                                                          |
| -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                                                | Existing route; preserve.                                                                                                                                                         |
| `/destinations`                                    | Existing catalog; preserve.                                                                                                                                                       |
| `/destinations/[slug]`                             | Current route uses mock repository records, visibly labeled SAMPLE. Replace with verified public destination data after the contract exists.                                      |
| `/packages`                                        | Existing all-packages catalog; preserve as canonical catalog.                                                                                                                     |
| `/packages/open-trip/camping`                      | Safe category landing; no product, schedule, price, or availability implied.                                                                                                      |
| `/packages/open-trip/one-day-trip`                 | Separate one-day experience landing. Never infer that a route is easy or eligible without operational review. The former `/tektok` path redirects here.                           |
| `/packages/private-trip`                           | Separate configured private product catalog from custom request information.                                                                                                      |
| `/packages/[slug]`                                 | Current detail route reads a mock package repository and labels all sample content. No live schedule or availability. Reserve `open-trip` and `private-trip` as route namespaces. |
| `/private-trip/request`                            | Local-only form builds a temporary summary. It does not send or store customer data; replace with intake only after API and privacy contracts exist.                              |
| `/team`                                            | Searchable demo directory with Guide, Assistant, Porter, Documenter, and Admin filters; records are fictional.                                                                    |
| `/team/[slug]`                                     | Demo profile detail separates organizational roles, operational roles, and skills; no verified availability, rating, or assignment.                                               |
| `/gallery`, `/blog`                                | Routes show honest empty states. Add entries only after owned media/editorial content and publishing contracts exist. Stock editorial assets are not trip documentation.          |
| `/blog/[slug]`                                     | Current route reads editorial sample fixtures; replace them with approved content after the publishing contract exists.                                                           |
| `/about`                                           | Route redirects to existing `/#about` to avoid duplicating the current introduction. Replace with an approved company story when available.                                       |
| `/contact`                                         | Route has a local-only demo form; official channels are absent and no message is transmitted.                                                                                     |
| `/faq`                                             | Answers cover product categories and clearly say when official safety, payment, or cancellation information is unavailable.                                                       |
| `/booking`, `/booking/[reference]`, `/check-order` | Local demo only. Replace with backend-driven booking, capacity, payment, reference lookup, authorization, and policy contracts before operational use.                            |

The root dynamic route `/packages/[slug]` and static `/packages/private-trip` share the same segment
position. Static routing takes precedence; therefore `private-trip` must remain a reserved slug.

## Product domain boundaries

- **Travel catalog:** Destination and trail information are separate from the sellable Package.
  Package classification uses `TripType` (OPEN/PRIVATE) and `TripExperience` (CAMPING/ONE_DAY_TRIP) as
  independent dimensions. A combination is publishable only when destination and operations data
  support it.
- **Package configuration:** Itinerary variants, meeting points, prices, tiers, inclusions,
  exclusions, and add-ons are package configuration, not fields hard-coded into reusable cards.
  Tiers are optional and package-specific.
- **Departure and capacity:** Schedule, meeting-point selection, capacity, and availability must be
  read and validated by the backend. The frontend may present returned values but cannot reserve
  inventory or calculate authoritative prices.
- **Custom private request:** Requests can describe destinations outside the published catalog.
  The eventual request contract must support destination suggestions/free text, date flexibility,
  group size, experience preference, meeting point, guide/crew preference, transport, documentation,
  special needs, and notes. Admin review and quotation are distinct from a confirmed booking.
- **Team:** A member has independent, many-to-many Organizational Roles, Operational Roles, and
  Skills/Specializations. Certifications, languages, destination experience, portfolio, trip history,
  rating/reviews, and availability are optional evidence fields and must only display when verified.
  Public directory filters may include All, Guide, Assistant, Porter, Documenter, and Admin; this
  presentation category must not collapse the underlying role relations into one field. Crew
  preferences are requests; final assignments are an admin operation and a separate entity.
- **Supporting services:** Rental, merchandise, transport, documentation, and partnerships remain
  separate product areas. They should be prioritized only after catalog, ownership, policy, and
  operational requirements are confirmed.

These are frontend product boundaries, not proposed API schemas. Generate request/response types
from backend OpenAPI contracts once those contracts exist. Keep view models and validation separate
from transport DTOs.

## Backend evidence and integration boundary

The sibling backend is a NestJS modular monolith with `/api/v1` prefix and runtime-generated OpenAPI
as the contract source. Current application modules register only `GET /api/v1/health`. Global
request validation rejects unknown fields; API conventions require ISO timestamps, stable
identifiers, deterministic pagination, a consistent error envelope, and backend authorization.
Prisma contains `User`, `AuthSession`, and `AuthEvent` persistence models. Login/session issuance,
authorization, tenant/RBAC, travel, booking, payment, team, and supporting-service operations are
not implemented. Do not add guessed endpoints or browser-side operational fixtures.

Before integrating each feature, capture the actual OpenAPI operation, DTO, error envelope,
authorization requirement, pagination, and state transitions. Frontend loading/error/empty UI may be
built independently; success and availability must be driven by actual responses.

## Work order and parallel boundaries

1. **Public catalog foundation:** Category navigation and responsive catalog states can progress
   independently. Destination and package detail/data work waits for published content and API
   contracts.
2. **Team presentation foundation:** Empty directory, taxonomy presentation, and accessible shell
   can progress independently. Profiles, search results, availability, and preference submission
   wait for team contracts and verified records.
3. **Supporting pages:** About, FAQ, contact, blog, and gallery have usable public content. Replace
   editorial photography with NUN-owned trip documentation when the client supplies approved assets.
4. **Backend integration:** Build shared data-access and error mapping from generated OpenAPI when
   its operations are available. Do not build fake auth, booking, payment, customer, finance,
   availability, or crew assignment states.
5. **Admin operations:** Map permissions and workflows before feature UI. A route or hidden menu is
   not authorization.

## Dashboard module foundation

The current dashboard has no authenticated user, permission model, or data API. Its overview metrics,
activity feed, and shortcuts are preview content only. Package, destination, team, and article rows
read the shared mock providers; booking and customer rows use synthetic local preview records.
Schedules, trip operations, finance, settings, and help remain empty-state previews. No section can
mutate data or perform an operational action. The workspace must keep this status visible until the
backend identity/session and authorization contracts exist.

| Module                            | Frontend workflow boundary                                                                                                                                   | Backend prerequisite                                                                       |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| Destinations and packages/content | Draft, validate, preview, publish, and unpublish confirmed catalog content.                                                                                  | CMS/catalog DTOs, media contract, publication rules, permissions.                          |
| Team                              | Maintain profiles with multiple organizational/operational roles, skills, certifications, languages, experience, portfolio, and availability when supported. | Team-member and role/skill relations, authorization, evidence/availability fields.         |
| Schedules and trips               | Configure departures and operations; distinguish requested crew preferences from final crew assignments.                                                     | Schedule, capacity, operational states, team availability, assignment permissions.         |
| Bookings and customers            | Review requests/bookings and customer data with scoped access.                                                                                               | Booking/customer contracts, lifecycle, privacy controls, backend authorization.            |
| Finance and payments              | Review payment evidence and financial summaries without client-side totals becoming authoritative.                                                           | Payment/refund/expense contracts, audit trail, permission model, server-calculated totals. |
| Settings and help                 | Expose only confirmed workspace configuration and support content.                                                                                           | Account/tenant policies and approved content.                                              |

No tenant model, RBAC, roles, or permissions are present in the current backend schema. Do not assume
single-tenant access is safe by default or embed authorization rules in frontend navigation.

Catalog categories and team directory presentation can be developed in parallel after their
navigation boundaries stabilize. Booking, payment, finance, schedules, availability, and crew
assignment remain backend-dependent and must not be presented as operational.
