# Preparación De Monitoreo

Este documento registra la preparación de monitoreo del frontend BankAccounts para la entrega de Unidad 3.

## Señales Actuales Del Frontend

El frontend es una aplicación estática React/Vite servida por nginx dentro de la imagen Docker.

Señal disponible:

- `GET /health`: nginx retorna `200 ok` para health checks de contenedor y Kubernetes.
- Logs estructurados JSON en consola del navegador para flujos funcionales y llamadas API.

Consumidores configurados:

- Usuarios de Docker pueden consultar `http://localhost:<port>/health`.
- Las probes de readiness y liveness de Kubernetes usan `/health`.
- Las herramientas de observabilidad del navegador pueden recolectar los logs JSON de consola si se instala un collector o SDK aprobado.

## Logs Estructurados

El frontend emite logs estructurados en formato JSON usando `console.info`, `console.warn` y `console.error`. Esta salida permite recolección futura sin acoplar la aplicación a una plataforma específica en esta fase.

Campos base:

- `timestamp`: fecha ISO del evento.
- `level`: `debug`, `info`, `warn` o `error`.
- `event`: nombre estable del evento.
- `sessionId`: identificador técnico de sesión del navegador.
- `environment`: valor de `VITE_APP_ENV`.
- `appVersion`: valor de `VITE_APP_VERSION`.
- `context`: datos técnicos del evento.

Eventos funcionales disponibles:

- `account.create.started`, `account.create.succeeded`, `account.create.failed`.
- `account.search.started`, `account.search.succeeded`, `account.search.failed`.
- `account.status_update.started`, `account.status_update.succeeded`, `account.status_update.failed`.
- `account.close.started`, `account.close.succeeded`, `account.close.failed`.

Eventos de API disponibles:

- `api.request.succeeded`: request HTTP exitoso.
- `api.request.rejected`: backend respondio con estado HTTP de error.
- `api.request.failed`: error de red, CORS o fallo antes de recibir respuesta HTTP.

Los logs de API incluyen `method`, `path`, `requestId`, `durationMs` y `status` cuando existe respuesta HTTP. Cada request envia el header `X-Request-Id` para permitir correlacion futura con backend o gateways.

Politica de datos:

- No registrar `ownerName`.
- No registrar saldos ni payloads completos.
- No registrar tokens, credenciales ni headers sensibles.
- Usar `accountId` solo cuando ya existe una cuenta creada o consultada.

Variables relevantes:

- `VITE_LOG_LEVEL`: nivel minimo de logs. Valores: `debug`, `info`, `warn`, `error`, `silent`.
- `VITE_APP_ENV`: ambiente reportado en logs.
- `VITE_APP_VERSION`: version de aplicacion reportada en logs.

Ejemplo:

```json
{
  "timestamp": "2026-06-16T22:10:00.000Z",
  "level": "info",
  "event": "api.request.succeeded",
  "sessionId": "ses_lx123",
  "environment": "local",
  "appVersion": "0.0.0",
  "context": {
    "method": "POST",
    "path": "/api/v1/accounts",
    "requestId": "req_lx456",
    "durationMs": 84,
    "status": 201
  }
}
```

## Preparación Para Prometheus

El frontend no expone métricas de aplicación directamente. Para un frontend estático, las métricas de Prometheus deben provenir de la capa de ejecución.

Opciones recomendadas:

- Métricas del ingress controller, si el cluster las expone para Prometheus.
- nginx exporter como sidecar o DaemonSet para conteo de requests, códigos de respuesta, latencia y conexiones activas.
- Blackbox exporter para checks HTTP contra la URL del frontend y `/health`.
- Métricas de CI/CD desde GitHub Actions o Jenkins para duración y tasa de fallos de builds.

Targets sugeridos para Prometheus:

- Endpoint `/health` del frontend mediante blackbox exporter.
- Métricas de disponibilidad del deployment de Kubernetes.
- Métricas de requests del ingress agrupadas por código de estado.
- Uso de CPU y memoria del contenedor desde métricas del cluster.

## Preparación Para Grafana

Paneles sugeridos:

- Porcentaje de disponibilidad del frontend.
- Distribución de códigos HTTP.
- Tasa de requests.
- Percentiles de latencia de respuesta.
- Readiness de pods y contador de reinicios.
- Uso de CPU y memoria.
- Tasa de éxito y duración de builds si hay métricas de pipeline disponibles.

## Evidencia De Kubernetes

El deployment de fase 6 incluye probes:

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

Evidencia esperada después del despliegue:

- `kubectl get pods -n bankaccounts` mostrando pods listos.
- `kubectl describe deployment bankaccounts-frontend -n bankaccounts` mostrando la configuración de probes.
- Captura de `/health` retornando `ok`.
- Captura de dashboard de Grafana si existe stack de monitoreo.

## Limitaciones

- Aún no se recolectan métricas de rendimiento del navegador.
- No existe endpoint de métricas custom del frontend.
- Los logs se emiten localmente en consola; la recoleccion centralizada requiere integrar un SDK o collector aprobado.
- La configuración Prometheus/Grafana depende de infraestructura compartida del equipo final de despliegue.
- El backend debería exponer sus propias métricas operacionales, idealmente con Spring Boot Actuator y Micrometer.

## Mejoras Futuras

Si se requiere monitoreo más profundo del frontend, considerar:

- Recolección de Web Vitals hacia un backend o plataforma de observabilidad.
- Integración de nginx Prometheus exporter.
- Envio de logs estructurados a un endpoint interno o collector OpenTelemetry cuando exista destino aprobado.
- Instrumentación OpenTelemetry en navegador si existe un collector aprobado.
- Checks sintéticos de los flujos crear/consultar/actualizar/cerrar en un ambiente no productivo.

## Lista De Verificación De Evidencia De Entrega

- Captura del endpoint de salud.
- Captura o extracto de configuración de probes de Kubernetes.
- Captura de estado de targets de Prometheus si está disponible.
- Captura de dashboard de Grafana si está disponible.
- Notas explicando responsabilidades de monitoreo entre frontend, backend e infraestructura.
