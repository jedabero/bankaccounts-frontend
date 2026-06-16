# Delivery Evidence Checklist

Use this checklist to prepare the final Unit 3 delivery package.

## Repository Evidence

- [ ] Public frontend repository URL: `https://github.com/jedabero/bankaccounts-frontend`
- [ ] Source code visible in repository.
- [ ] README visible at repository root.
- [ ] CI workflow visible at `.github/workflows/ci.yml`.
- [ ] Jenkinsfile visible at repository root.
- [ ] Dockerfile and nginx config visible at repository root.
- [ ] Kubernetes manifests visible under `k8s/`.

## Local Application Evidence

- [ ] Screenshot of frontend home screen.
- [ ] Screenshot of create account flow.
- [ ] Screenshot of search by id flow.
- [ ] Screenshot of account detail view.
- [ ] Screenshot of status update flow.
- [ ] Screenshot of close account flow.
- [ ] Screenshot of backend error handling, such as missing account id.

## Backend Integration Evidence

- [ ] Backend running at `http://localhost:8080`.
- [ ] Swagger UI screenshot: `http://localhost:8080/swagger-ui.html`.
- [ ] OpenAPI JSON available: `http://localhost:8080/api-docs`.
- [ ] Frontend using `VITE_API_BASE_URL=http://localhost:8080`.

## Validation Evidence

- [ ] `pnpm lint` output.
- [ ] `pnpm audit --audit-level high` output.
- [ ] `pnpm build` output.
- [ ] Docker build output, if Docker is available.
- [ ] Kubernetes dry-run output, if a reachable cluster context is available.

## CI/CD Evidence

- [ ] GitHub Actions workflow run screenshot.
- [ ] GitHub Actions lint step evidence.
- [ ] GitHub Actions audit step evidence.
- [ ] GitHub Actions build step evidence.
- [ ] GitHub Actions Docker build step evidence.
- [ ] Jenkins pipeline screenshot or configuration evidence, if Jenkins is available.
- [ ] Notes for any pipeline stages deferred due to missing credentials or infrastructure.

## Security Evidence

- [ ] `pnpm audit --audit-level high` result.
- [ ] SonarQube or SonarCloud project screenshot, if configured.
- [ ] SonarQube or SonarCloud quality gate screenshot, if configured.
- [ ] Snyk project screenshot, if configured.
- [ ] Explanation of deferred SonarQube or Snyk integration if credentials are unavailable.

## Monitoring Evidence

- [ ] `/health` endpoint screenshot.
- [ ] Kubernetes readiness/liveness probe manifest screenshot or excerpt.
- [ ] Prometheus target status screenshot, if available.
- [ ] Grafana dashboard screenshot, if available.
- [ ] Explanation of monitoring responsibilities between frontend, backend, and infrastructure.

## Kubernetes Evidence

- [ ] `kubectl get namespace bankaccounts` output, if cluster is available.
- [ ] `kubectl get pods -n bankaccounts` output, if cluster is available.
- [ ] `kubectl get svc -n bankaccounts` output, if cluster is available.
- [ ] Ingress or service access evidence, if cluster is available.
- [ ] Notes for image registry, backend URL, and ingress host replacements.

## Technical Document Evidence

- [ ] `docs/technical-delivery.md` included.
- [ ] CI/CD flow explained.
- [ ] Tools used explained.
- [ ] Security readiness explained.
- [ ] Monitoring readiness explained.
- [ ] Operational efficiency reflection included.
- [ ] Pending integration items documented.
