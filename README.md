# BankAccounts Frontend

Frontend en React, Vite, TypeScript y pnpm para la API Spring Boot de BankAccounts.

Repositorio: `https://github.com/jedabero/bankaccounts-frontend`

Backend de referencia: `https://github.com/javel3232/BankAccounts`

## Propósito

Este proyecto fue creado para "Fundamentos de DevOps - Unidad 3 - Actividad 1". Incluye un MVP funcional de frontend y artefactos de entrega DevOps para CI/CD, contenedorización, preparación para Kubernetes, preparación de seguridad, preparación de monitoreo y documentación de evidencia técnica.

## Funcionalidades

- Crear una cuenta bancaria.
- Consultar una cuenta por id.
- Mostrar el detalle de una cuenta.
- Cambiar el estado de una cuenta.
- Cerrar una cuenta.
- Mostrar estados de carga, éxito, vacío y error.
- Validar nombre del titular requerido, id numérico y saldo inicial no negativo.

La aplicación no incluye una página de listado/tabla de todas las cuentas porque el backend no expone un endpoint de listado.

## Dependencia Del Backend

El frontend consume el backend BankAccounts en:

```text
http://localhost:8080/api/v1/accounts
```

Endpoints verificados del backend:

| Método   | Ruta                           | Propósito                    |
| -------- | ------------------------------ | ---------------------------- |
| `POST`   | `/api/v1/accounts`             | Crear cuenta.                |
| `GET`    | `/api/v1/accounts/{id}`        | Consultar cuenta por id.     |
| `PATCH`  | `/api/v1/accounts/{id}/status` | Actualizar estado de cuenta. |
| `DELETE` | `/api/v1/accounts/{id}`        | Cerrar cuenta.               |

Valores de estado de cuenta:

```text
ACTIVE, INACTIVE, CLOSED
```

Documentación del backend cuando está en ejecución:

- Swagger UI: `http://localhost:8080/swagger-ui.html`
- OpenAPI JSON: `http://localhost:8080/api-docs`

## Variables De Entorno

Crea un archivo local `.env` si necesitas usar una URL diferente para el backend:

```bash
VITE_API_BASE_URL=http://localhost:8080
```

La aplicación usa `http://localhost:8080` por defecto cuando `VITE_API_BASE_URL` no está definida.

Importante: Vite inserta las variables `VITE_*` en el JavaScript del navegador. No pongas secretos en variables de entorno del frontend.

## Desarrollo Local

Usa Node.js 24 y pnpm 10.13.1. Si usas `nvm`:

```bash
nvm use
corepack enable && corepack prepare pnpm@10.13.1 --activate
```

Instalar dependencias:

```bash
pnpm install
```

Ejecutar el frontend:

```bash
pnpm dev
```

Ejecutar validación:

```bash
pnpm lint
pnpm audit --audit-level high
pnpm build
```

Previsualizar el build de producción:

```bash
pnpm preview
```

## Ejecución Con El Backend

Desde el repositorio del backend, inicia PostgreSQL y la aplicación Spring Boot según el README del backend:

```bash
docker compose up -d
./gradlew bootRun
```

Luego ejecuta este frontend:

```bash
pnpm dev
```

Si el navegador bloquea las peticiones por CORS, configura CORS en el backend o en la infraestructura de despliegue. El frontend no debe saltarse la política de seguridad del backend.

## Docker

Construir la imagen estática del frontend:

```bash
docker build \
  --build-arg VITE_API_BASE_URL=http://localhost:8080 \
  -t bankaccounts-frontend:local .
```

Ejecutar la imagen:

```bash
docker run --rm -p 8081:80 bankaccounts-frontend:local
```

Endpoint de salud:

```text
http://localhost:8081/health
```

## Pruebas Full-Stack Con Docker Compose

Usa el archivo `../docker-compose.yml` del workspace para ejecutar PostgreSQL, el backend Spring Boot y el frontend juntos para pruebas locales de integración:

```bash
docker compose up --build
```

Servicios:

- Frontend: `http://localhost:8081`
- Salud del frontend: `http://localhost:8081/health`
- API del backend por proxy del frontend: `http://localhost:8081/api/v1/accounts`
- Acceso directo al backend: `http://localhost:8080`
- Puerto de PostgreSQL en el host: `localhost:5433`

La construcción específica para Compose usa `nginx.compose.conf` y compila Vite con `VITE_API_BASE_URL` vacío. Así las llamadas del navegador usan `/api/v1/accounts` con el mismo origen, y nginx las redirige al contenedor del backend. Esto evita problemas de CORS durante pruebas con Docker.

Detener el stack:

```bash
docker compose down
```

Eliminar el volumen de prueba de PostgreSQL:

```bash
docker compose down -v
```

## CI/CD

Workflow de GitHub Actions:

- `.github/workflows/ci.yml`
- Instala dependencias con pnpm.
- Ejecuta lint.
- Ejecuta auditoría de dependencias para severidad alta.
- Construye el frontend.
- Valida la construcción de la imagen Docker.

Pipeline de Jenkins:

- `Jenkinsfile`
- Replica las etapas de instalación, lint, build y construcción Docker.
- Deja despliegue, escaneos y rollout como placeholders hasta aprobar credenciales y detalles de infraestructura.

## Kubernetes

Los archivos de preparación para Kubernetes están en `k8s/`:

- `namespace.yaml`
- `configmap.yaml`
- `deployment.yaml`
- `service.yaml`
- `ingress.yaml`
- `README.md`

Validar cuando exista un contexto de Kubernetes alcanzable:

```bash
kubectl apply --dry-run=client -f k8s/
```

## Seguridad Y Monitoreo

Preparación de seguridad:

- `docs/security.md`
- `sonar-project.properties`
- `pnpm audit --audit-level high`
- Preparación para SonarQube/SonarCloud documentada sin guardar secretos.
- Preparación para Snyk documentada sin guardar secretos.

Preparación de monitoreo:

- `docs/monitoring.md`
- Endpoint nginx `/health`.
- Probes de Kubernetes para readiness/liveness.
- Estrategia de evidencia Prometheus/Grafana documentada para un frontend estático.

## Documentación

- `docs/frontend-architecture.md`: contrato del backend y arquitectura del frontend.
- `docs/quality-baseline.md`: base de calidad con lint, build, accesibilidad y prueba manual.
- `docs/security.md`: preparación de seguridad y plan de evidencia.
- `docs/monitoring.md`: preparación de monitoreo y plan de evidencia.
- `docs/technical-delivery.md`: resumen técnico de entrega para Unidad 3.
- `docs/evidence-checklist.md`: checklist final de evidencias.

## Reflexión Sobre Eficiencia Operacional

La solución separa el frontend del backend, mantiene explícito el contrato de API y automatiza verificaciones repetibles mediante CI. Los artefactos de Docker y Kubernetes hacen reproducibles los pasos de despliegue, mientras que los documentos de seguridad y monitoreo aclaran qué evidencia puede generarse desde el frontend y qué depende de infraestructura compartida. Esto reduce el riesgo de handoff manual y hace más predecible la integración posterior con Azure, Jenkins, SonarQube, Snyk, Prometheus y Grafana.
