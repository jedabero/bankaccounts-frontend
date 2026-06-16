# Monitoring Readiness

This document records monitoring readiness for the BankAccounts frontend in Unit 3 delivery.

## Current Frontend Signals

The frontend is a static React/Vite application served by nginx in the Docker image.

Available signal:

- `GET /health`: nginx returns `200 ok` for container and Kubernetes health checks.

Configured consumers:

- Docker users can call `http://localhost:<port>/health`.
- Kubernetes readiness and liveness probes use `/health`.

## Prometheus Readiness

The frontend does not currently expose application metrics directly. For a static frontend, Prometheus metrics should come from the runtime layer.

Recommended options:

- Ingress controller metrics, if the cluster ingress controller exposes Prometheus metrics.
- nginx exporter sidecar or DaemonSet for request counts, response codes, latency, and active connections.
- Blackbox exporter for HTTP availability checks against the frontend URL and `/health`.
- CI/CD metrics from GitHub Actions or Jenkins for build duration and failure rate.

Suggested Prometheus targets:

- Frontend `/health` endpoint via blackbox exporter.
- Kubernetes deployment availability metrics.
- Ingress request metrics, grouped by status code.
- Container CPU and memory usage from cluster metrics.

## Grafana Readiness

Suggested dashboard panels:

- Frontend availability percentage.
- HTTP status code distribution.
- Request rate.
- Response latency percentiles.
- Pod readiness and restart count.
- CPU and memory usage.
- CI/CD success rate and build duration if pipeline metrics are available.

## Kubernetes Evidence

The Phase 6 deployment includes probes:

```yaml
readinessProbe:
  httpGet:
    path: /health
    port: http
livenessProbe:
  httpGet:
    path: /health
    port: http
```

Expected evidence after deployment:

- `kubectl get pods -n bankaccounts` showing ready frontend pods.
- `kubectl describe deployment bankaccounts-frontend -n bankaccounts` showing probe configuration.
- Screenshot of `/health` returning `ok`.
- Grafana dashboard screenshot if monitoring stack is available.

## Limitations

- Browser-side performance metrics are not collected yet.
- No frontend custom metrics endpoint exists.
- Prometheus/Grafana setup depends on the shared infrastructure owned by the final deployment team.
- The backend should expose its own operational metrics separately, ideally through Spring Boot Actuator and Micrometer.

## Future Enhancements

If deeper frontend monitoring is required, consider:

- Web Vitals collection to a backend endpoint or observability platform.
- nginx Prometheus exporter integration.
- OpenTelemetry browser instrumentation if an approved collector exists.
- Synthetic checks for create/search/update/close flows in a non-production environment.

## Delivery Evidence Checklist

- Health endpoint screenshot.
- Kubernetes probe configuration screenshot or manifest excerpt.
- Prometheus target status screenshot if available.
- Grafana dashboard screenshot if available.
- Notes explaining monitoring responsibilities split between frontend, backend, and infrastructure.
