# BankAccounts Frontend

React, Vite, TypeScript, and pnpm frontend for the BankAccounts Spring Boot API.

Repository: `https://github.com/jedabero/bankaccounts-frontend`

Backend reference: `https://github.com/javel3232/BankAccounts`

## Purpose

This project was created for "Fundamentos de DevOps - Unidad 3 - Actividad 1". It provides a minimal frontend MVP and DevOps delivery artifacts for CI/CD, containerization, Kubernetes readiness, security readiness, monitoring readiness, and technical evidence documentation.

## Features

- Create a bank account.
- Search an account by id.
- Display account details.
- Change account status.
- Close an account.
- Show loading, success, empty, and error states.
- Validate required owner name, numeric account id, and non-negative initial balance.

The app does not include a list/table page because the backend does not expose a list endpoint.

## Backend Dependency

The frontend consumes the BankAccounts backend at:

```text
http://localhost:8080/api/v1/accounts
```

Verified backend endpoints:

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/api/v1/accounts` | Create account. |
| `GET` | `/api/v1/accounts/{id}` | Search account by id. |
| `PATCH` | `/api/v1/accounts/{id}/status` | Update account status. |
| `DELETE` | `/api/v1/accounts/{id}` | Close account. |

Account status values:

```text
ACTIVE, INACTIVE, CLOSED
```

Backend documentation when running:

- Swagger UI: `http://localhost:8080/swagger-ui.html`
- OpenAPI JSON: `http://localhost:8080/api-docs`

## Environment Variables

Create a local `.env` file if a different backend URL is needed:

```bash
VITE_API_BASE_URL=http://localhost:8080
```

The app defaults to `http://localhost:8080` when `VITE_API_BASE_URL` is not set.

Important: Vite embeds `VITE_*` variables into browser JavaScript. Do not put secrets in frontend environment variables.

## Local Development

Use Node.js 24 and pnpm 10.13.1. If you use `nvm`:

```bash
nvm use
corepack enable && corepack prepare pnpm@10.13.1 --activate
```

Install dependencies:

```bash
pnpm install
```

Run the frontend:

```bash
pnpm dev
```

Run validation:

```bash
pnpm lint
pnpm audit --audit-level high
pnpm build
```

Preview the production build:

```bash
pnpm preview
```

## Running With The Backend

From the backend repository, start PostgreSQL and the Spring Boot app according to the backend README:

```bash
docker compose up -d
./gradlew bootRun
```

Then run this frontend:

```bash
pnpm dev
```

If browser requests are blocked by CORS, configure CORS in the backend or deployment infrastructure. The frontend does not bypass backend security policy.

## Docker

Build the static frontend image:

```bash
docker build \
  --build-arg VITE_API_BASE_URL=http://localhost:8080 \
  -t bankaccounts-frontend:local .
```

Run the image:

```bash
docker run --rm -p 8081:80 bankaccounts-frontend:local
```

Health endpoint:

```text
http://localhost:8081/health
```

## Full-Stack Docker Compose Testing

Use the workspace-level `../docker-compose.yml` to run PostgreSQL, the Spring Boot backend, and the frontend together for local integration testing:

```bash
cd ~/projects/fdevops
docker compose up --build
```

Services:

- Frontend: `http://localhost:8081`
- Frontend health: `http://localhost:8081/health`
- Backend API through frontend proxy: `http://localhost:8081/api/v1/accounts`
- Backend direct access: `http://localhost:8080`
- PostgreSQL host port: `localhost:5433`

The Compose-specific frontend build uses `nginx.compose.conf` and builds Vite with an empty `VITE_API_BASE_URL`, so browser API calls use same-origin `/api/v1/accounts` and nginx proxies them to the backend container. This avoids local browser CORS issues during Docker-based testing.

Stop the stack:

```bash
cd ~/projects/fdevops
docker compose down
```

Remove the PostgreSQL test volume:

```bash
cd ~/projects/fdevops
docker compose down -v
```

## CI/CD

GitHub Actions workflow:

- `.github/workflows/ci.yml`
- Installs dependencies with pnpm.
- Runs lint.
- Runs high-severity dependency audit.
- Builds the frontend.
- Validates Docker image build.

Jenkins pipeline:

- `Jenkinsfile`
- Mirrors install, lint, build, and Docker build stages.
- Leaves deployment, scans, and rollout as placeholders until credentials and infrastructure details are approved.

## Kubernetes

Kubernetes readiness files are under `k8s/`:

- `namespace.yaml`
- `configmap.yaml`
- `deployment.yaml`
- `service.yaml`
- `ingress.yaml`
- `README.md`

Validate when a reachable Kubernetes context is configured:

```bash
kubectl apply --dry-run=client -f k8s/
```

## Security And Monitoring

Security readiness:

- `docs/security.md`
- `sonar-project.properties`
- `pnpm audit --audit-level high`
- SonarQube/SonarCloud readiness documented without committing secrets.
- Snyk readiness documented without committing secrets.

Monitoring readiness:

- `docs/monitoring.md`
- nginx `/health` endpoint.
- Kubernetes liveness/readiness probes.
- Prometheus/Grafana evidence strategy documented for static frontend deployment.

## Documentation

- `docs/frontend-architecture.md`: backend contract and frontend architecture.
- `docs/quality-baseline.md`: lint/build/accessibility/smoke-test baseline.
- `docs/security.md`: security readiness and evidence plan.
- `docs/monitoring.md`: monitoring readiness and evidence plan.
- `docs/technical-delivery.md`: Unit 3 technical delivery summary.
- `docs/evidence-checklist.md`: final evidence checklist.

## Operational Efficiency Reflection

The solution separates the frontend from the backend, keeps the API contract explicit, and automates repeatable checks through CI. Container and Kubernetes artifacts make deployment steps reproducible, while security and monitoring documents clarify which evidence can be generated by the frontend and which items depend on shared infrastructure. This reduces manual handoff risk and makes later Azure, Jenkins, SonarQube, Snyk, Prometheus, and Grafana integration more predictable.
