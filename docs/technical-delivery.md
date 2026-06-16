# Technical Delivery Document

Project: BankAccounts Frontend

Activity: Fundamentos de DevOps - Unidad 3 - Actividad 1

Frontend repository: `https://github.com/jedabero/bankaccounts-frontend`

Backend repository: `https://github.com/javel3232/BankAccounts`

## 1. Overview

The frontend is a React, Vite, TypeScript, and pnpm application that consumes the BankAccounts Spring Boot backend. It provides a minimal functional interface for the API operations that exist in the backend:

- Create a bank account.
- Search a bank account by id.
- Display account details.
- Change account status.
- Close an account.

The frontend intentionally does not implement account listing because the backend does not expose a list endpoint.

## 2. Architecture

Main frontend layers:

- `src/domain/account.ts`: API-aligned domain types.
- `src/lib/config.ts`: frontend configuration for backend base URL.
- `src/lib/api.ts`: typed API client using `fetch`.
- `src/components/*`: accessible form and display components.
- `src/App.tsx`: single-page workflow orchestration.

Backend API base path:

```text
/api/v1/accounts
```

Environment variable:

```text
VITE_API_BASE_URL=http://localhost:8080
```

## 3. CI Flow

GitHub Actions workflow: `.github/workflows/ci.yml`

The workflow validates the frontend with:

```bash
pnpm install --frozen-lockfile
pnpm lint
pnpm audit --audit-level high
pnpm build
docker build --build-arg VITE_API_BASE_URL=http://localhost:8080 -t bankaccounts-frontend:ci .
```

Expected evidence:

- Screenshot of a successful GitHub Actions run.
- Screenshot or log section showing lint, audit, build, and Docker build stages.

## 4. CD Readiness

Jenkins pipeline file: `Jenkinsfile`

The Jenkinsfile defines stages for:

- Checkout.
- Install.
- Lint.
- Build.
- Docker Build.
- Delivery Placeholder.

Deployment is intentionally a placeholder until the team provides registry credentials, cluster details, and approved infrastructure targets.

Expected evidence:

- Screenshot of Jenkins pipeline configuration or run, if available.
- Notes explaining which credentials and infrastructure values remain external.

## 5. Containerization

Container files:

- `Dockerfile`
- `nginx.conf`
- `.dockerignore`

The Dockerfile uses a multi-stage build:

- Node stage builds the Vite static assets.
- nginx stage serves the generated `dist/` folder.

The nginx container exposes:

- `/`: frontend application.
- `/health`: health endpoint returning `ok`.

Expected evidence:

- Docker build log.
- Screenshot of frontend running from container.
- Screenshot of `/health` endpoint.

## 6. Kubernetes Readiness

Kubernetes manifests are under `k8s/`:

- `namespace.yaml`
- `configmap.yaml`
- `deployment.yaml`
- `service.yaml`
- `ingress.yaml`

The deployment includes:

- Two replicas.
- Resource requests and limits.
- Readiness and liveness probes using `/health`.
- Placeholder image `ghcr.io/jedabero/bankaccounts-frontend:latest`.

Expected evidence:

- `kubectl apply --dry-run=client -f k8s/` output from a reachable cluster context.
- `kubectl get pods -n bankaccounts` screenshot.
- `kubectl get svc -n bankaccounts` screenshot.
- Ingress or service access screenshot if a cluster is available.

## 7. Security Readiness

Security files:

- `docs/security.md`
- `sonar-project.properties`

Implemented baseline:

- ESLint.
- TypeScript build.
- High-severity dependency audit with pnpm.
- SonarQube/SonarCloud project metadata.
- Snyk integration plan without committed secrets.

Expected evidence:

- `pnpm audit --audit-level high` output.
- SonarQube/SonarCloud quality gate screenshot, if configured.
- Snyk vulnerability summary screenshot, if configured.

## 8. Monitoring Readiness

Monitoring file: `docs/monitoring.md`

Implemented readiness:

- nginx `/health` endpoint.
- Kubernetes liveness probe.
- Kubernetes readiness probe.
- Prometheus/Grafana monitoring strategy for a static frontend.

Recommended monitoring sources:

- Ingress controller metrics.
- nginx exporter.
- Blackbox exporter for `/health`.
- Kubernetes pod metrics.
- CI/CD build metrics.

Expected evidence:

- `/health` endpoint screenshot.
- Kubernetes probe manifest excerpt.
- Prometheus target status screenshot, if available.
- Grafana dashboard screenshot, if available.

## 9. Validation Summary

Local validation commands:

```bash
pnpm lint
pnpm audit --audit-level high
pnpm build
```

Additional validation when tools are available:

```bash
docker build --build-arg VITE_API_BASE_URL=http://localhost:8080 -t bankaccounts-frontend:local .
kubectl apply --dry-run=client -f k8s/
```

Known environment limitations during local development:

- Docker CLI may not be available in WSL unless Docker Desktop integration is enabled.
- `kubectl apply --dry-run=client` may still require a reachable cluster context for API discovery.
- Browser API calls may require backend CORS configuration.

## 10. Operational Efficiency Reflection

This solution improves operational efficiency by separating frontend delivery from backend development while keeping the backend API contract explicit. Automated validation through GitHub Actions reduces manual verification effort. The Dockerfile and Kubernetes manifests make runtime expectations repeatable. The security and monitoring documents identify what is already implemented and what depends on shared infrastructure, which reduces ambiguity during handoff to teammates managing Azure resources, Jenkins, SonarQube, Snyk, Prometheus, and Grafana.

## 11. Pending Integration Items

- Publish Docker image to the approved registry.
- Replace Kubernetes image placeholder with the published image.
- Configure real backend URL for target environment.
- Configure SonarQube or SonarCloud secrets.
- Configure Snyk token if Snyk is selected.
- Connect Prometheus/Grafana or equivalent monitoring stack.
- Capture final screenshots and pipeline evidence.
