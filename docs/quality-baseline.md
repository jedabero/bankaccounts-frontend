# Quality Baseline

Phase 4 establishes the current frontend quality baseline for the BankAccounts MVP. No additional dependencies were added in this phase.

## Automated Validation

Run these commands before each handoff:

```bash
pnpm lint
pnpm build
```

Expected result:

- ESLint passes without errors.
- TypeScript compilation passes through `tsc -b`.
- Vite production build completes successfully.

## Accessibility Checks

Implemented baseline:

- Every form control has a visible label.
- Invalid form input sets `aria-invalid`.
- Form validation errors use `role="alert"`.
- API success messages use `role="status"`.
- API error messages use `role="alert"` and assertive live-region behavior.
- Buttons are disabled while their matching request is pending.
- Closed accounts disable unsupported status and close actions.
- The selected account detail region has an accessible heading.

Manual checks still recommended:

- Navigate all forms and actions with keyboard only.
- Confirm focus outlines are visible in light and dark modes.
- Confirm color contrast for status badges and error text.
- Confirm screen reader announcement of form and API errors.

## Functional Smoke Test

With the backend running at `http://localhost:8080`, verify:

1. Create account with a non-blank owner name and initial balance `>= 0`.
2. Search for the created account by id.
3. Update status between `ACTIVE` and `INACTIVE`.
4. Close the account.
5. Confirm closed account actions are disabled in the UI.
6. Search for a missing id and confirm the backend error is shown.

## Known Quality Gaps

- No automated component tests yet.
- No API-client unit tests yet.
- No end-to-end tests yet.
- Browser CORS behavior depends on backend or infrastructure configuration.
- Security, monitoring, Docker, CI/CD, and Kubernetes readiness are planned for later phases.

## Test Dependencies Deferred

The following dependencies may be useful later, but were not added in Phase 4:

- `vitest`
- `@testing-library/react`
- `@testing-library/jest-dom`
- `jsdom`

Justification for deferral: the current academic MVP can validate baseline quality with lint, TypeScript build, and documented manual smoke tests. Automated tests can be added later if required by delivery scope.
