# Arquitectura Del Frontend BankAccounts

La fase 1 confirma el contrato del backend y define la arquitectura MVP para el frontend en React, Vite y TypeScript. En esa fase no se implementó comportamiento de frontend.

## Contrato Del Backend

Origen del backend para desarrollo local:

```text
http://localhost:8080
```

Ruta base de la API:

```text
/api/v1/accounts
```

Endpoints verificados:

| Método | Ruta | Propósito |
| --- | --- | --- |
| `POST` | `/api/v1/accounts` | Crear una cuenta bancaria. |
| `GET` | `/api/v1/accounts/{id}` | Consultar una cuenta por id. |
| `PATCH` | `/api/v1/accounts/{id}/status` | Actualizar el estado de una cuenta. |
| `DELETE` | `/api/v1/accounts/{id}` | Cerrar una cuenta. |

Request para crear cuenta:

```ts
type CreateAccountRequest = {
  ownerName: string
  initialBalance: number
}
```

Request para actualizar estado:

```ts
type UpdateStatusRequest = {
  status: AccountStatus
}
```

Valores de estado:

```ts
type AccountStatus = "ACTIVE" | "INACTIVE" | "CLOSED"
```

Respuesta de cuenta:

```ts
type AccountResponse = {
  id: number
  accountNumber: string
  ownerName: string
  balance: number
  status: AccountStatus
  createdAt: string
  updatedAt: string
}
```

Respuesta de error:

```ts
type ApiErrorResponse = {
  timestamp: string
  status: number
  error: string
  message: string
}
```

Reglas de validación desde los DTO del backend:

- `ownerName` es requerido y no puede estar en blanco.
- `initialBalance` es requerido y debe ser mayor o igual a `0`.
- `status` es requerido.

Comportamiento del backend relevante para la UI:

- Las cuentas nuevas se crean como `ACTIVE`.
- El número de cuenta lo genera el backend.
- `DELETE /api/v1/accounts/{id}` cierra la cuenta en lugar de eliminarla físicamente.
- Al cerrar una cuenta, el estado pasa a `CLOSED` y el saldo queda en `0`.
- Actualizar o cerrar una cuenta ya cerrada puede retornar `409 Conflict`.
- Una cuenta inexistente retorna `404 Not Found`.
- No existe endpoint de listado, por lo que el MVP no debe mostrar una tabla/listado de todas las cuentas.

## Alcance Del MVP

El MVP soporta únicamente los endpoints existentes del backend:

- Crear una cuenta bancaria.
- Consultar una cuenta por id.
- Mostrar detalles de una cuenta.
- Cambiar el estado de una cuenta.
- Cerrar una cuenta.

Fuera de alcance para el MVP:

- Listar todas las cuentas.
- Autenticación y autorización.
- Historial de transacciones.
- Depósitos o retiros.
- Modificaciones al backend.

## Estructura Del Frontend

Estructura principal:

```text
src/
  App.tsx
  App.css
  index.css
  domain/
    account.ts
  lib/
    api.ts
    config.ts
  components/
    AccountCreateForm.tsx
    AccountSearchForm.tsx
    AccountDetails.tsx
    AccountStatusForm.tsx
    FeedbackMessage.tsx
```

Responsabilidades:

- `src/domain/account.ts`: tipos de cuenta y constantes de estado.
- `src/lib/config.ts`: configuración de entorno del frontend.
- `src/lib/api.ts`: cliente tipado de API usando `fetch`.
- `src/components/*`: formularios y componentes de visualización accesibles.
- `src/App.tsx`: coordina estado local y llamadas API en una pantalla única.

El MVP no necesita routing, estado global ni librería de componentes UI.

## Estrategia De Entorno

Usar una variable de entorno de Vite para el origen del backend:

```text
VITE_API_BASE_URL=http://localhost:8080
```

El cliente API llama a:

```text
${VITE_API_BASE_URL}/api/v1/accounts
```

Si CORS bloquea el desarrollo local en navegador, lo preferible es configurar CORS en el backend o en la infraestructura. Como alternativa local, se puede usar un proxy de Vite, pero producción sigue necesitando una estrategia documentada para la URL del backend.

## Base De Calidad

Cada fase de implementación debe mantener estos comandos en verde:

```bash
pnpm lint
pnpm build
```

La validación manual con el backend en ejecución debe cubrir:

- Crear cuenta con datos válidos.
- Rechazar nombre de titular en blanco antes de enviar.
- Rechazar saldo inicial negativo antes de enviar.
- Consultar una cuenta existente por id.
- Mostrar error `404` del backend para una cuenta inexistente.
- Cambiar estado a `INACTIVE` y luego a `ACTIVE`.
- Cerrar cuenta y mostrar la respuesta con estado cerrado.
- Mostrar error `409` al intentar modificar una cuenta cerrada.

## Siguiente Fase

La fase 2 agregó únicamente:

- `.env.example`
- `src/domain/account.ts`
- `src/lib/config.ts`
- `src/lib/api.ts`

No se requirieron dependencias adicionales para esa fase.
