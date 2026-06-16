# Base De Calidad

La fase 4 establece la base actual de calidad del MVP frontend de BankAccounts. No se agregaron dependencias adicionales en esta fase.

## Validación Automatizada

Ejecutar estos comandos antes de cada entrega:

```bash
pnpm lint
pnpm build
```

Resultado esperado:

- ESLint pasa sin errores.
- TypeScript compila mediante `tsc -b`.
- El build de producción de Vite termina correctamente.

## Verificaciones De Accesibilidad

Base implementada:

- Cada control de formulario tiene una etiqueta visible.
- Los campos inválidos usan `aria-invalid`.
- Los errores de validación usan `role="alert"`.
- Los mensajes de éxito de API usan `role="status"`.
- Los errores de API usan `role="alert"` y región viva asertiva.
- Los botones se deshabilitan mientras su operación está pendiente.
- Las cuentas cerradas deshabilitan acciones no soportadas.
- La región de detalle de cuenta seleccionada tiene encabezado accesible.

Verificaciones manuales recomendadas:

- Navegar todos los formularios y acciones usando solo teclado.
- Confirmar que los outlines de foco sean visibles en modo claro y oscuro.
- Confirmar contraste de color en badges de estado y texto de error.
- Confirmar que lectores de pantalla anuncien errores de formulario y API.

## Prueba Funcional Rápida

Con el backend ejecutándose en `http://localhost:8080`, verificar:

1. Crear cuenta con nombre de titular no vacío y saldo inicial `>= 0`.
2. Consultar la cuenta creada por id.
3. Cambiar estado entre `ACTIVE` e `INACTIVE`.
4. Cerrar la cuenta.
5. Confirmar que las acciones de cuenta cerrada quedan deshabilitadas en la UI.
6. Consultar un id inexistente y confirmar que se muestra el error del backend.

## Brechas De Calidad Conocidas

- Aún no hay pruebas automatizadas de componentes.
- Aún no hay pruebas unitarias del cliente API.
- Aún no hay pruebas end-to-end.
- El comportamiento de CORS en navegador depende del backend o de la infraestructura.
- Seguridad, monitoreo, Docker, CI/CD y Kubernetes se preparan con artefactos dedicados.

## Dependencias De Prueba Diferidas

Estas dependencias pueden ser útiles más adelante, pero no fueron agregadas en la fase 4:

- `vitest`
- `@testing-library/react`
- `@testing-library/jest-dom`
- `jsdom`

Justificación: el MVP académico actual puede validar su base de calidad con lint, build de TypeScript y pruebas manuales documentadas. Las pruebas automatizadas pueden agregarse después si el alcance de entrega lo exige.
