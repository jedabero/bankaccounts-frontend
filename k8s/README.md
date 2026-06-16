# Notas De Despliegue En Kubernetes

Estos manifiestos preparan el frontend BankAccounts para un despliegue en Kubernetes dentro de la entrega de Unidad 3. Son intencionalmente genéricos y deben alinearse con el registro de contenedores final, el ingress del cluster y los detalles del servicio backend antes de usarse en producción.

## Archivos

- `namespace.yaml`: crea el namespace `bankaccounts`.
- `configmap.yaml`: documenta el valor esperado de la URL base de API del frontend.
- `deployment.yaml`: ejecuta la imagen estática del frontend servida por nginx.
- `service.yaml`: expone el frontend dentro del cluster.
- `ingress.yaml`: ejemplo opcional de nginx ingress para ambientes locales o demo.

## Estrategia Actual De Configuración En Runtime

El frontend actual de Vite lee `VITE_API_BASE_URL` en tiempo de build. Esto significa que la imagen Docker debe construirse con la URL del backend objetivo:

```bash
docker build \
  --build-arg VITE_API_BASE_URL=http://localhost:8080 \
  -t ghcr.io/jedabero/bankaccounts-frontend:latest .
```

El `ConfigMap` existe como documentación de despliegue y preparación futura. Todavía no cambia el bundle JavaScript ya construido al iniciar el contenedor.

Si más adelante se requieren cambios de URL del backend en runtime, se debe introducir un archivo pequeño de configuración, como `/config.js`, generado por el entrypoint del contenedor y leído por el frontend antes de realizar llamadas API.

## Validación Dry Run

Validar los manifiestos localmente antes de aplicarlos a un cluster:

```bash
kubectl apply --dry-run=client -f k8s/
```

Nota: algunas versiones de `kubectl` todavía contactan el API server configurado para discovery o validación OpenAPI durante dry runs de cliente. Si el contexto actual de Kubernetes apunta a un cluster no disponible, este comando puede fallar antes de validar los manifiestos. Reejecutarlo después de seleccionar un contexto de cluster alcanzable.

## Orden De Aplicación

```bash
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
kubectl apply -f k8s/ingress.yaml
```

## Valores A Reemplazar Antes De Un Despliegue Real

- `deployment.yaml`: reemplazar `ghcr.io/jedabero/bankaccounts-frontend:latest` por la imagen producida por el pipeline CI/CD aprobado.
- `configmap.yaml`: alinear `VITE_API_BASE_URL` con la URL del backend usada al construir la imagen.
- `ingress.yaml`: reemplazar `bankaccounts.local` por el host real o eliminar el ingress si se usa otra estrategia de exposición.
- Agregar image pull secrets si el registro es privado.

## Comprobaciones De Salud

El contenedor frontend expone `/health` desde nginx. Las probes de readiness y liveness de Kubernetes usan ese endpoint.

## Supuestos De Infraestructura

- El deployment y los nombres de servicio del backend pertenecen al trabajo de integración backend/infraestructura.
- La conexión con recursos de Azure está fuera de esta fase del frontend.
- Certificados TLS, DNS público, credenciales de registro y namespaces del cluster deben ser proporcionados por el entorno final de despliegue.
