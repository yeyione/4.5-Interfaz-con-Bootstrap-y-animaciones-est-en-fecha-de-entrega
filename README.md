# Catálogo Rick and Morty (v3.0)

Actividad: diseño responsivo con Bootstrap y animaciones en Angular.

## Instalación y ejecución

```bash
npm install
ng serve
```

Credenciales de prueba para el panel de admin: `admin` / `1234`.

## 1. Instalación de Bootstrap

Comando ejecutado:

```bash
ng add @ng-bootstrap/ng-bootstrap
```

Archivos modificados por el comando:

| Archivo                 | Cambio                                                                                                               |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `package.json`          | Se agregaron `@ng-bootstrap/ng-bootstrap`, `bootstrap` y `@popperjs/core` (y `@angular/localize` como devDependency) |
| `angular.json`          | Estilos de Bootstrap y configuración de build                                                                        |
| `src/app/app.config.ts` | Se agregó `importProvidersFrom(NgbModule)`                                                                           |
| `src/main.ts`           | Import de `@angular/localize/init`                                                                                   |
| `tsconfig.app.json`     | Tipos de `@angular/localize`                                                                                         |
| `tsconfig.spec.json`    | Tipos de `@angular/localize`                                                                                         |

Para las animaciones se instaló además:

```bash
npm i @angular/animations@22.3.2
```

## 2. Diseño responsivo

| 375 px                            | 768 px                           | 1280 px                            |
| --------------------------------- | -------------------------------- | ---------------------------------- |
| ![375 px](/docs/capturas/375.png) | ![768 px](docs/capturas/768.png) | ![1280 px](docs/capturas/1280.png) |

- 375 px: navbar colapsada (hamburguesa), tarjetas en 1 columna.
- 768 px: tarjetas en 3 columnas.
- 1280 px: navbar horizontal, tarjetas en 4 columnas.

## 3. Directivas de ng-bootstrap

| Directiva       | Componente donde se usa                      |
| --------------- | -------------------------------------------- |
| `ngbCollapse`   | `App` (navbar con menú hamburguesa)          |
| `ngbDropdown`   | `App` (menú de usuario con "Cerrar sesión")  |
| `NgbModal`      | `App` (confirmación para cerrar sesión)      |
| `ngbPagination` | `Lista` (paginación del catálogo)            |
| `ngbTooltip`    | `Tarjeta` (botones "Ver detalle" y "Quitar") |

## 4. Animaciones

| Qué se anima                                     | Técnica                                                            | Componente             |
| ------------------------------------------------ | ------------------------------------------------------------------ | ---------------------- |
| Entrada escalonada de tarjetas                   | `trigger` + `query(':enter')` + `stagger` (`@angular/animations`)  | `Lista`                |
| Salida de tarjeta con "Quitar" (versión inicial) | `transition(':leave')` (`@angular/animations`)                     | `Lista`                |
| Salida de tarjeta con "Quitar" (versión final)   | CSS nativo: `animate.leave` + `@keyframes`                         | `Lista` / `styles.css` |
| Menú lateral (offcanvas propio)                  | `state` (`cerrado`/`abierto`) + `transition`                       | `App`                  |
| Cambio de página                                 | View Transitions (`withViewTransitions()` + `::view-transition-*`) | Router / `styles.css`  |

Archivos de animación: `src/app/animations/lista.animation.ts` y `src/app/animations/menu.animation.ts`.

## 5. Comparativo: `@angular/animations` vs CSS nativo

Se reimplementó la animación de salida de la tarjeta sin `@angular/animations`.

| Aspecto          | `@angular/animations`                                                                                 | CSS nativo (`animate.enter` / `animate.leave`)           |
| ---------------- | ----------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Líneas de código | Archivo TS aparte, imports, `animations: []` en el componente y trigger en el HTML (aprox. 10 líneas) | Una clase CSS y un atributo en el HTML (aprox. 4 líneas) |
| Facilidad        | Mayor curva de aprendizaje (`trigger`, `state`, `query`, `stagger`)                                   | Más simple: es CSS normal                                |
| Rendimiento      | Agrega un paquete extra al bundle y se apoya en la Web Animations API                                 | Sin dependencia extra; el navegador lo optimiza          |
| Cuándo usarlo    | Secuencias complejas, animaciones por estados y escalonados con `query`/`stagger`                     | Entradas y salidas simples de elementos                  |

**Conclusión:** CSS nativo para entradas y salidas simples; `@angular/animations` cuando se necesitan estados o coordinación entre varios elementos.

## 6. Accesibilidad

Se respeta la preferencia del usuario de reducir el movimiento en `src/styles.css`:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
```
