# Repository Guidelines

## Project Structure & Module Organization

This repository is a single Next.js application for the public travel site and operations dashboard. Route pages and layouts live in `src/app`; route groups `(public)` and `(dashboard)` organize the two areas without changing their URLs. Keep route files thin and put domain UI, hooks, schemas, and view models in `src/features`. Shared UI belongs in `src/components`, and API and general helpers belong in `src/lib`. Architecture and engineering guidance are in `docs/`. There is no dedicated test directory or test framework configured yet.

## Build, Test, and Development Commands

Use Node.js 22 or newer and `npm install` to install dependencies. Run `npm run dev` for the local server at `http://localhost:3000`. Before submitting changes, run:

- `npm run lint` — ESLint checks the repository.
- `npm run format:check` — verifies Prettier formatting in `src` TypeScript and CSS files.
- `npm run typecheck` — runs strict TypeScript checks without emitting files.
- `npm run build` — creates the production Next.js build.

There is no `npm test` script; add suitable component or end-to-end coverage when establishing tests for a user journey.

## Coding Style & Naming Conventions

Use two spaces, UTF-8, and LF line endings. Prettier uses single quotes, semicolons, trailing commas, and a 100-character print width. Write application code in TypeScript/TSX, use descriptive kebab-case filenames (for example, `public-site-header.tsx`), and keep types explicit. ESLint forbids explicit `any` and requires consistent type-only imports. Prefer the `@/*` alias for imports from `src`.

## Testing Guidelines

No test framework or coverage threshold is currently configured. Run all four checks above; CI runs lint, formatting, type checking, dependency audit, and build for pull requests and pushes to `main`. For UI changes, verify responsive behavior, accessibility, and loading, empty, and error states as relevant.

## Commit & Pull Request Guidelines

Recent commits use short conventional prefixes such as `feat:`, `feat(dashboard):`, `docs:`, `chore:`, and `ci:`. Use the same pattern and describe the change in the subject. Pull requests should explain the user-visible or technical change, link the related issue when applicable, and include screenshots for visual changes. Ensure CI passes and update relevant docs when routes, configuration, or integration contracts change.

## Security & Configuration

Copy `.env.example` to `.env.local` for local settings; configure `NEXT_PUBLIC_API_BASE_URL` for the backend. Never commit secrets or real customer information. Treat public environment variables as browser-visible.
