# Preparación De Monitoreo

Este documento registra la preparación de monitoreo del frontend BankAccounts para la entrega de Unidad 3.

## Señales Actuales Del Frontend

El frontend es una aplicación estática React/Vite servida por nginx dentro de la imagen Docker.

Señal disponible:

- `GET /health`: nginx retorna `200 ok` para health checks de contenedor y Kubernetes.

Consumidores configurados:

- Usuarios de Docker pueden consultar `http://localhost:<port>/health`.
- Las probes de readiness y liveness de Kubernetes usan `/health`.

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
- La configuración Prometheus/Grafana depende de infraestructura compartida del equipo final de despliegue.
- El backend debería exponer sus propias métricas operacionales, idealmente con Spring Boot Actuator y Micrometer.

## Mejoras Futuras

Si se requiere monitoreo más profundo del frontend, considerar:

- Recolección de Web Vitals hacia un backend o plataforma de observabilidad.
- Integración de nginx Prometheus exporter.
- Instrumentación OpenTelemetry en navegador si existe un collector aprobado.
- Checks sintéticos de los flujos crear/consultar/actualizar/cerrar en un ambiente no productivo.

## Lista De Verificación De Evidencia De Entrega

- Captura del endpoint de salud.
- Captura o extracto de configuración de probes de Kubernetes.
- Captura de estado de targets de Prometheus si está disponible.
- Captura de dashboard de Grafana si está disponible.
- Notas explicando responsabilidades de monitoreo entre frontend, backend e infraestructura.
