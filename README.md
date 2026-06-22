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

Cada principio tiene su carpeta en `src/0X-...` con un estado `before/` (el problema) y `after/` (el refactor), para que la trazabilidad sea evidente.

## Bitácora de reflexión

### 01 · SRP — Responsabilidad Única
**Problema:** `ProductBloc` gestionaba el inventario y, además, armaba y enviaba correos. Dos razones para cambiar en una sola clase.

**Solución:** separé en `InventoryService` (inventario), `NotificationService` (contrato de notificación con `EmailNotificationService`) y un `ProductManager` que orquesta ambos recibiéndolos por constructor.

> *¿Qué pasaría si mañana notificamos por WhatsApp en lugar de Email?*
> Antes tendría que modificar `ProductBloc` (la clase de inventario) y arriesgarme a romper la lógica de stock. Ahora solo creo una clase nueva `WhatsAppNotificationService` que implemente `NotificationService` y la inyecto: **cero cambios** en el inventario ni en el orquestador. Antes habría tocado 1 clase crítica; ahora agrego 1 clase nueva sin tocar las existentes.

### 02 · OCP — Abierto/Cerrado
**Problema:** `EspecieApi` llamaba directamente a `axios`. La clase no estaba cerrada a modificación.

**Solución:** patrón Adaptador. Definí la interfaz `HttpClient` y dos adaptadores: `AxiosHttpClient` y `FetchHttpClient`. `EspecieApi` depende solo del contrato.

> *Si se detecta una vulnerabilidad en axios y debes migrar a fetch en minutos, ¿qué tan rápido lo harías?*
> En segundos: cambio la instancia inyectada de `AxiosHttpClient` por `FetchHttpClient` en el punto de composición. `EspecieApi` no cambia ni una línea. El código quedó **abierto a extensión** (nuevos adaptadores) y **cerrado a modificación**.

### 03 · LSP — Sustitución de Liskov
**Problema:** `VehicleManager` decidía con `instanceof` cómo recorrer la reserva. Cada vehículo nuevo exigía otro `if/else`.

**Solución:** contrato común `Vehiculo` con `recorrer()`. `Camioneta`, `Bicicleta` y `Dron` lo implementan; el manager los trata por la abstracción.

> *Si la reserva adquiere un "Dron", ¿podría tu manager procesarlo sin añadir if/else?*
> Sí. Creé la clase `Dron implements Vehiculo` y el `VehicleManager` la procesa sin modificarse: cualquier subtipo es sustituible porque todos cumplen el mismo contrato. Se eliminó por completo la cadena de `instanceof`.

### 04 · ISP — Segregación de Interfaz
**Problema:** la interfaz `Bird` obligaba a toda ave a `volar()` y `nadar()`. El `Pinguino` lanzaba error en `volar()`.

**Solución:** segregué en capacidades: `Ave` (comer), `Voladora` (volar) y `Nadadora` (nadar). Cada ave implementa solo lo que sabe hacer.

> *¿Cómo evita tu diseño que un "Pingüino" tenga un método fly() que lance errores?*
> El `Pinguino` implementa `Ave` y `Nadadora`, pero **no** `Voladora`. Por lo tanto el método `volar()` ni siquiera existe en él: el compilador lo garantiza. Es imposible llamarlo, así que no hay error que lanzar.

### 05 · DIP — Inversión de Dependencias
**Problema:** `PostService` hacía `new MySqlDatabase()` dentro de sí. Imposible sustituirla en pruebas sin tocar el código.

**Solución:** abstracción `Database` con `MySqlDatabase` y `MockDatabase`. `PostService` recibe la dependencia por constructor.

> *¿Qué tan fácil es inyectar un "MockDatabase" para pruebas unitarias ahora?*
> Inmediato: `new PostService(new MockDatabase())`. El `MockDatabase` captura lo guardado en memoria para hacer aserciones. El módulo de alto nivel (`PostService`) y el de bajo nivel (la BD concreta) dependen ambos de la abstracción `Database`, no al revés.
