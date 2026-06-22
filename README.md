# Proyecto Integrador: SOLID & Arquitectura Limpia

**Reserva Ecológica "Vida Natural"** · Ingeniería de Software · Universidad de las Fuerzas Armadas ESPE

Metodología: Aprendizaje Basado en Problemas (ABP). La evaluación se basa en la trazabilidad del historial de Git y en esta bitácora de reflexión.

## Estructura

Cada principio SOLID se desarrolló en su propia rama y se fusionó (merge) hacia `main`:

| Principio | Rama | Caso de la reserva |
|-----------|------|--------------------|
| SRP | `feature/01-srp` | `ProductBloc` gestiona inventario y envía correos |
| OCP | `feature/02-ocp` | Dependencia rígida de `axios` |
| LSP | `feature/03-lsp` | `VehicleManager` usa `instanceof` |
| ISP | `feature/04-isp` | Interfaz `Bird` obliga a nadar y volar |
| DIP | `feature/05-dip` | `PostService` instancia dependencias concretas |

## Cómo ejecutar

```bash
npm install
npm run build
npm start
```

## Bitácora de reflexión

> Se completa a medida que se resuelve cada principio (ver más abajo, una sección por rama).
