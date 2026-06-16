# Security Readiness

This document records the security analysis readiness for the BankAccounts frontend in Unit 3 delivery.

## Current Security Baseline

Implemented checks:

- TypeScript compilation through `pnpm build`.
- ESLint validation through `pnpm lint`.
- Dependency vulnerability audit through `pnpm audit --audit-level high`.
- Docker build validation in CI.
- Static frontend served by nginx with no embedded credentials.

No secrets are committed. Environment-specific values such as API URLs, registry credentials, SonarQube tokens, and Snyk tokens must be configured in CI/CD secret stores.

## GitHub Actions

The CI workflow runs:

```bash
pnpm install --frozen-lockfile
pnpm lint
pnpm audit --audit-level high
pnpm build
docker build --build-arg VITE_API_BASE_URL=http://localhost:8080 -t bankaccounts-frontend:ci .
```

The audit step fails the workflow for high severity vulnerabilities or above.

## SonarQube Readiness

The repository includes `sonar-project.properties` with project metadata and source paths.

Required CI/CD variables when SonarQube or SonarCloud is approved:

- `SONAR_HOST_URL`
- `SONAR_TOKEN`

Example future scanner command:

```bash
sonar-scanner \
  -Dsonar.host.url="$SONAR_HOST_URL" \
  -Dsonar.token="$SONAR_TOKEN"
```

Expected evidence:

- Screenshot of the SonarQube/SonarCloud project overview.
- Quality gate result.
- Issues summary.
- Technical debt or maintainability rating.

## Snyk Readiness

Snyk integration requires a secret token and an approved organization/project setup. Do not commit the token.

Required CI/CD variable when Snyk is approved:

- `SNYK_TOKEN`

Example future commands:

```bash
snyk test --severity-threshold=high
snyk monitor
```

Expected evidence:

- Snyk project overview screenshot.
- Vulnerability summary.
- Remediation notes for any findings.

## Frontend-Specific Security Notes

- `VITE_API_BASE_URL` is public because Vite embeds it in browser JavaScript.
- Do not store credentials, database URLs, tokens, or private infrastructure values in Vite environment variables.
- Runtime backend access control must be enforced by the backend and infrastructure, not by the frontend.
- Browser CORS policy must be configured intentionally in backend or ingress infrastructure.

## Delivery Evidence Checklist

- CI workflow run showing lint, audit, build, and Docker build validation.
- SonarQube/SonarCloud quality gate evidence if available.
- Snyk vulnerability evidence if available.
- Notes explaining any deferred security integration due to missing credentials or shared infrastructure ownership.
