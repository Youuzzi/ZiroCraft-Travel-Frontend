# Operations authentication entry

The `/login` route is the browser entry point for staff access to the operations workspace.

## Integration contract

- API base URL: `NEXT_PUBLIC_API_BASE_URL`, defaulting to `http://localhost:3001/api/v1` for local development.
- Submit: `POST /auth/login` with JSON `{ email, password }`.
- Requests include browser credentials so the API can issue its HttpOnly session cookie.
- Successful login navigates to `/dashboard`; authentication state is verified by the protected-session API.
- Credential failures use a generic message and do not disclose whether an email exists.
- The frontend never stores passwords or session tokens in browser storage.

## Current boundary

The login page is the presentation and request-integration layer. The backend authentication/session implementation must merge before this flow can be considered operational. Dashboard route protection and role-based authorization are separate requirements and must be implemented before production exposure. No self-registration, password-reset, or seeded administrator flow is implied.
