# Documento Técnico De Entrega

Proyecto: BankAccounts Frontend

Actividad: Fundamentos de DevOps - Unidad 3 - Actividad 1

Repositorio frontend: `https://github.com/jedabero/bankaccounts-frontend`

Repositorio backend: `https://github.com/javel3232/BankAccounts`

## 1. Resumen

El frontend es una aplicación React, Vite, TypeScript y pnpm que consume el backend Spring Boot de BankAccounts. Provee una interfaz funcional mínima para las operaciones de API existentes en el backend:

- Crear una cuenta bancaria.
- Consultar una cuenta bancaria por id.
- Mostrar detalles de una cuenta.
- Cambiar el estado de una cuenta.
- Cerrar una cuenta.

El frontend no implementa listado de cuentas porque el backend no expone un endpoint de listado.

## 2. Arquitectura

Capas principales del frontend:

- `src/domain/account.ts`: tipos de dominio alineados con la API.
- `src/lib/config.ts`: configuración del frontend para la URL base del backend.
- `src/lib/api.ts`: cliente API tipado usando `fetch`.
- `src/components/*`: formularios y componentes de visualización accesibles.
- `src/App.tsx`: orquestación del flujo en una pantalla única.

Ruta base de la API del backend:

```text
/api/v1/accounts
```

Variable de entorno:

```text
VITE_API_BASE_URL=http://localhost:8080
```

## 3. Flujo CI

Workflow de GitHub Actions: `.github/workflows/ci.yml`

El workflow valida el frontend con:

```bash
pnpm install --frozen-lockfile
pnpm lint
pnpm audit --audit-level high
pnpm build
docker build --build-arg VITE_API_BASE_URL=http://localhost:8080 -t bankaccounts-frontend:ci .
```

Evidencia esperada:

- Captura de una ejecución exitosa de GitHub Actions.
- Captura o sección de logs mostrando las etapas de lint, auditoría, build y Docker build.

## 4. Preparación CD

Archivo de pipeline Jenkins: `Jenkinsfile`

El Jenkinsfile define etapas para:

- Checkout.
- Install.
- Lint.
- Build.
- Docker Build.
- Delivery Placeholder.

El despliegue queda intencionalmente como placeholder hasta que el equipo proporcione credenciales de registro, detalles del cluster y destinos de infraestructura aprobados.

Evidencia esperada:

- Captura de configuración o ejecución del pipeline Jenkins, si está disponible.
- Notas explicando qué credenciales y valores de infraestructura siguen siendo externos.

## 5. Contenedorización

Archivos de contenedor:

- `Dockerfile`
- `nginx.conf`
- `.dockerignore`

El Dockerfile usa un build multi-stage:

- La etapa Node construye los assets estáticos de Vite.
- La etapa nginx sirve la carpeta generada `dist/`.

El contenedor nginx expone:

- `/`: aplicación frontend.
- `/health`: endpoint de salud que retorna `ok`.

Evidencia esperada:

- Log de Docker build.
- Captura del frontend ejecutándose desde contenedor.
- Captura del endpoint `/health`.

## 6. Preparación Kubernetes

Los manifiestos de Kubernetes están en `k8s/`:

- `namespace.yaml`
- `configmap.yaml`
- `deployment.yaml`
- `service.yaml`
- `ingress.yaml`

El deployment incluye:

- Dos réplicas.
- Requests y limits de recursos.
- Probes de readiness y liveness usando `/health`.
- Imagen placeholder `ghcr.io/jedabero/bankaccounts-frontend:latest`.

Evidencia esperada:

- Salida de `kubectl apply --dry-run=client -f k8s/` desde un contexto de cluster alcanzable.
- Captura de `kubectl get pods -n bankaccounts`.
- Captura de `kubectl get svc -n bankaccounts`.
- Captura de acceso por ingress o service si hay cluster disponible.

## 7. Preparación De Seguridad

Archivos de seguridad:

- `docs/security.md`
- `sonar-project.properties`

Base implementada:

- ESLint.
- Build TypeScript.
- Auditoría de dependencias de severidad alta con pnpm.
- Metadatos de proyecto para SonarQube/SonarCloud.
- Plan de integración Snyk sin secretos guardados.

Evidencia esperada:

- Salida de `pnpm audit --audit-level high`.
- Captura del quality gate en SonarQube/SonarCloud, si está configurado.
- Captura del resumen de vulnerabilidades en Snyk, si está configurado.

## 8. Preparación De Monitoreo

Archivo de monitoreo: `docs/monitoring.md`

Preparación implementada:

- Endpoint nginx `/health`.
- Probe de liveness en Kubernetes.
- Probe de readiness en Kubernetes.
- Estrategia Prometheus/Grafana documentada para un frontend estático.

Fuentes de monitoreo recomendadas:

- Métricas del ingress controller.
- nginx exporter.
- Blackbox exporter para `/health`.
- Métricas de pods de Kubernetes.
- Métricas de builds CI/CD.

Evidencia esperada:

- Captura del endpoint `/health`.
- Extracto del manifiesto con probes de Kubernetes.
- Captura de target Prometheus si está disponible.
- Captura de dashboard Grafana si está disponible.

## 9. Resumen De Validación

Comandos de validación local:

```bash
pnpm lint
pnpm audit --audit-level high
pnpm build
```

Validaciones adicionales cuando las herramientas estén disponibles:

```bash
docker build --build-arg VITE_API_BASE_URL=http://localhost:8080 -t bankaccounts-frontend:local .
kubectl apply --dry-run=client -f k8s/
```

Limitaciones conocidas del entorno local:

- Docker CLI puede no estar disponible en WSL si la integración de Docker Desktop no está habilitada.
- `kubectl apply --dry-run=client` puede requerir un contexto de cluster alcanzable para discovery de API.
- Las llamadas API desde navegador pueden requerir configuración CORS en el backend.

## 10. Reflexión Sobre Eficiencia Operacional

Esta solución mejora la eficiencia operacional al separar la entrega del frontend del desarrollo del backend y mantener explícito el contrato de API. La validación automatizada con GitHub Actions reduce el esfuerzo de verificación manual. El Dockerfile y los manifiestos de Kubernetes hacen repetibles las expectativas de ejecución. Los documentos de seguridad y monitoreo identifican qué ya está implementado y qué depende de infraestructura compartida, reduciendo ambigüedad durante el handoff a compañeros que gestionen Azure, Jenkins, SonarQube, Snyk, Prometheus y Grafana.

## 11. Integraciones Pendientes

- Publicar la imagen Docker en el registro aprobado.
- Reemplazar el placeholder de imagen en Kubernetes por la imagen publicada.
- Configurar la URL real del backend para el entorno objetivo.
- Configurar secretos de SonarQube o SonarCloud.
- Configurar token de Snyk si se selecciona Snyk.
- Conectar Prometheus/Grafana o una solución equivalente de monitoreo.
- Capturar screenshots finales y evidencia de pipelines.
