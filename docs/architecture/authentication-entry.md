# Operations authentication entry

The `/login` route is the browser entry point for staff access to the operations workspace.

## Integration contract

- API base URL: `NEXT_PUBLIC_API_BASE_URL`, defaulting to `http://localhost:8080/api/v1` for local development.
- Login: `POST /auth/login` with JSON `{ email, password }`. The backend issues an HttpOnly session cookie and returns `mfaRequired` plus a session-bound `csrfToken`.
- When `mfaRequired` is true, the page completes authentication through `POST /auth/mfa/verify`; a recovery-code fallback uses `POST /auth/mfa/recovery`.
- The frontend verifies the resulting session through `GET /auth/me` before navigating to `/dashboard`.
- Requests include browser credentials. The API client keeps the CSRF token in JavaScript memory and sends `X-CSRF-Token` for mutating requests.
- Credential failures use a generic message and do not disclose whether an email exists.
- The frontend never reads, stores, or exposes the HttpOnly session token, passwords, or CSRF token in browser storage.

## Access boundary

The dashboard layout checks `GET /auth/me` before rendering the workspace and redirects unauthenticated sessions to `/login`. This is a user-experience guard, not an authorization boundary. Backend authorization remains mandatory for every protected resource and mutation.

MFA enrollment, role-based page-level visibility, and a logout control are not implemented by this frontend integration. No self-registration, password-reset, or seeded administrator flow is implied.
