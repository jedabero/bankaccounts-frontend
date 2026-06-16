# Lista De Verificación De Evidencias De Entrega

Usa este checklist para preparar el paquete final de entrega de Unidad 3.

## Evidencia Del Repositorio

- [ ] URL pública del repositorio frontend: `https://github.com/jedabero/bankaccounts-frontend`
- [ ] Código fuente visible en el repositorio.
- [ ] README visible en la raíz del repositorio.
- [ ] Workflow CI visible en `.github/workflows/ci.yml`.
- [ ] Jenkinsfile visible en la raíz del repositorio.
- [ ] Dockerfile y configuración nginx visibles en la raíz del repositorio.
- [ ] Manifiestos Kubernetes visibles en `k8s/`.

## Evidencia De Aplicación Local

- [ ] Captura de la pantalla principal del frontend.
- [ ] Captura del flujo de creación de cuenta.
- [ ] Captura del flujo de consulta por id.
- [ ] Captura de la vista de detalle de cuenta.
- [ ] Captura del flujo de actualización de estado.
- [ ] Captura del flujo de cierre de cuenta.
- [ ] Captura de manejo de error del backend, por ejemplo cuenta inexistente.

## Evidencia De Integración Con Backend

- [ ] Backend ejecutándose en `http://localhost:8080`.
- [ ] Captura de Swagger UI: `http://localhost:8080/swagger-ui.html`.
- [ ] OpenAPI JSON disponible: `http://localhost:8080/api-docs`.
- [ ] Frontend usando `VITE_API_BASE_URL=http://localhost:8080`.

## Evidencia De Validación

- [ ] Salida de `pnpm lint`.
- [ ] Salida de `pnpm audit --audit-level high`.
- [ ] Salida de `pnpm build`.
- [ ] Salida de Docker build, si Docker está disponible.
- [ ] Salida de dry-run de Kubernetes, si hay un contexto de cluster alcanzable.

## Evidencia CI/CD

- [ ] Captura de ejecución del workflow de GitHub Actions.
- [ ] Evidencia del paso de lint en GitHub Actions.
- [ ] Evidencia del paso de auditoría en GitHub Actions.
- [ ] Evidencia del paso de build en GitHub Actions.
- [ ] Evidencia del paso de Docker build en GitHub Actions.
- [ ] Captura de pipeline Jenkins o evidencia de configuración, si Jenkins está disponible.
- [ ] Notas para etapas de pipeline diferidas por falta de credenciales o infraestructura.

## Evidencia De Seguridad

- [ ] Resultado de `pnpm audit --audit-level high`.
- [ ] Captura del proyecto en SonarQube o SonarCloud, si está configurado.
- [ ] Captura del quality gate en SonarQube o SonarCloud, si está configurado.
- [ ] Captura del proyecto en Snyk, si está configurado.
- [ ] Explicación de integración diferida de SonarQube o Snyk si no hay credenciales disponibles.

## Evidencia De Monitoreo

- [ ] Captura del endpoint `/health`.
- [ ] Captura o extracto del manifiesto con probes readiness/liveness de Kubernetes.
- [ ] Captura de estado de targets en Prometheus, si está disponible.
- [ ] Captura de dashboard Grafana, si está disponible.
- [ ] Explicación de responsabilidades de monitoreo entre frontend, backend e infraestructura.

## Evidencia Kubernetes

- [ ] Salida de `kubectl get namespace bankaccounts`, si hay cluster disponible.
- [ ] Salida de `kubectl get pods -n bankaccounts`, si hay cluster disponible.
- [ ] Salida de `kubectl get svc -n bankaccounts`, si hay cluster disponible.
- [ ] Evidencia de acceso por ingress o service, si hay cluster disponible.
- [ ] Notas sobre reemplazo de registro de imagen, URL del backend y host de ingress.

## Evidencia Del Documento Técnico

- [ ] `docs/technical-delivery.md` incluido.
- [ ] Flujo CI/CD explicado.
- [ ] Herramientas usadas explicadas.
- [ ] Preparación de seguridad explicada.
- [ ] Preparación de monitoreo explicada.
- [ ] Reflexión de eficiencia operacional incluida.
- [ ] Integraciones pendientes documentadas.
