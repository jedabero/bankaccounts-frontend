# Preparación De Seguridad

Este documento registra la preparación de análisis de seguridad del frontend BankAccounts para la entrega de Unidad 3.

## Base De Seguridad Actual

Verificaciones implementadas:

- Compilación TypeScript mediante `pnpm build`.
- Validación ESLint mediante `pnpm lint`.
- Auditoría de vulnerabilidades de dependencias mediante `pnpm audit --audit-level high`.
- Validación de build Docker en CI.
- Frontend estático servido por nginx sin credenciales embebidas.

No se guardan secretos en el repositorio. Valores específicos del entorno, como URLs de API, credenciales de registro, tokens de SonarQube y tokens de Snyk, deben configurarse en los almacenes de secretos del CI/CD.

## GitHub Actions

El workflow de CI ejecuta:

```bash
pnpm install --frozen-lockfile
pnpm lint
pnpm audit --audit-level high
pnpm build
docker build --build-arg VITE_API_BASE_URL=http://localhost:8080 -t bankaccounts-frontend:ci .
```

La auditoría falla el workflow si encuentra vulnerabilidades de severidad alta o superior.

## Preparación Para SonarQube

El repositorio incluye `sonar-project.properties` con metadatos del proyecto y rutas de código fuente.

Variables requeridas en CI/CD cuando SonarQube o SonarCloud sea aprobado:

- `SONAR_HOST_URL`
- `SONAR_TOKEN`

Comando futuro de ejemplo:

```bash
sonar-scanner \
  -Dsonar.host.url="$SONAR_HOST_URL" \
  -Dsonar.token="$SONAR_TOKEN"
```

Evidencia esperada:

- Captura del resumen del proyecto en SonarQube/SonarCloud.
- Resultado del quality gate.
- Resumen de issues.
- Rating de deuda técnica o mantenibilidad.

## Preparación Para Snyk

La integración con Snyk requiere un token secreto y una organización/proyecto aprobado. No se debe guardar el token en el repositorio.

Variable requerida en CI/CD cuando Snyk sea aprobado:

- `SNYK_TOKEN`

Comandos futuros de ejemplo:

```bash
snyk test --severity-threshold=high
snyk monitor
```

Evidencia esperada:

- Captura del resumen del proyecto en Snyk.
- Resumen de vulnerabilidades.
- Notas de remediación para hallazgos.

## Notas De Seguridad Específicas Del Frontend

- `VITE_API_BASE_URL` es público porque Vite lo inserta en JavaScript del navegador.
- No guardar credenciales, URLs de base de datos, tokens ni valores privados de infraestructura en variables de entorno de Vite.
- El control de acceso en runtime debe aplicarse en backend e infraestructura, no en el frontend.
- La política CORS debe configurarse intencionalmente en backend o ingress.

## Lista De Verificación De Evidencia De Entrega

- Ejecución de CI mostrando lint, auditoría, build y validación Docker.
- Evidencia de quality gate en SonarQube/SonarCloud si está disponible.
- Evidencia de vulnerabilidades en Snyk si está disponible.
- Notas que expliquen integraciones de seguridad diferidas por falta de credenciales o por depender de infraestructura compartida.
