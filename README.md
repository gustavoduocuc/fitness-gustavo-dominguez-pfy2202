# Entrenamientos

Aplicación web para registrar entrenamientos y seguir el progreso semana a semana.

El repositorio incluye el shell con el menú, el catálogo de entrenamientos (REST), el detalle de cada entrenamiento con sus ejercicios (GraphQL), la página de "no encontrado" y toda la infraestructura de pruebas, mocks y despliegue.

Sitio publicado: <https://gustavoduocuc.github.io/fitness-gustavo-dominguez-pfy2202>

## Stack

- **React 19** con Create React App (`react-scripts`)
- **React Router 7** en modo data router (`src/routing/routes.js`)
- **Tailwind CSS 3** con tokens de diseño en `src/index.css`
- **API REST mock** con [MSW](https://mswjs.io/) y un cliente `fetch` propio (`src/api`)
- **API GraphQL mock** con MSW y **Apollo Client** (`src/graphql`)
- **Jest + React Testing Library** para pruebas unitarias y de componentes, con la red simulada por MSW
- **Cypress** para pruebas de extremo a extremo
- **ESLint** con cero advertencias permitidas

### REST vs GraphQL en este proyecto

| | REST (`/api/*`) | GraphQL (`/graphql`) |
|---|---|---|
| Se usa para | Catálogo: lista de entrenamientos y categorías | Detalle de un entrenamiento con ejercicios anidados |
| Cliente | `getJson` + `useRemoteData` | Apollo Client + `useQuery` |
| Respuesta | La define el servidor (lista completa) | La define la query: solo los campos que pinta la vista |
| Errores | HTTP 4xx/5xx con `{ message }` | `{ errors }` con `extensions.code` (también con HTTP 200) |
| Mock (MSW) | `http.get(...)` | `graphql.query('GetWorkoutDetail')` |
| Falla simulada | `localStorage.mockFail = 'workouts'` | `localStorage.mockFail = 'graphql'` |

La falla simulada solo funciona fuera de producción: en la consola del navegador, `localStorage.setItem('mockFail', 'graphql')` y recarga.

No hay backend real: MSW intercepta las peticiones en el navegador (y en las pruebas) y responde con datos simulados. Está activo por defecto, también en el sitio publicado.

## Requisitos

- Node.js 22 (ver `.nvmrc`; con nvm basta `nvm use`)
- npm

## Cómo ejecutarlo

```bash
npm install
npm start
```

La app queda en <http://localhost:3000/fitness-gustavo-dominguez-pfy2202/> (con barra final; la ruta base viene del `homepage` de `package.json`). Si prefieres servirla en la raíz, usa `npm run start:e2e`, que levanta el mismo servidor con `PUBLIC_URL=/` en <http://localhost:3000>.

Para desactivar la API mock al compilar, copia `.env.example` a `.env.local` y descomenta `REACT_APP_USE_MOCKS=false`.

## Scripts

| Comando | Qué hace |
|---------|----------|
| `npm start` | Servidor de desarrollo |
| `npm test` | Jest en modo observación |
| `npm run test:coverage` | Toda la suite de Jest una vez, con cobertura |
| `npm run lint` | ESLint sobre `src` y `cypress`, sin advertencias permitidas |
| `npm run test:e2e` | Levanta el servidor y ejecuta Cypress sin interfaz |
| `npm run cy:open` | Abre Cypress en modo interactivo (con `npm run start:e2e` corriendo) |
| `npm run build` | Build de producción en `build/` (con `404.html` para las rutas de la SPA) |

## Pruebas y calidad

- **Unitarias y de componentes**: cada prueba vive junto a su archivo como `*.test.js`. La red se simula solo con MSW (`src/mocks`); para renderizar la app o un componente con router y Apollo usamos `renderWithProviders` (`src/testing`).
- **Cobertura**: `npm test -- --watchAll=false --coverage`. El umbral es 90 % en sentencias, funciones y líneas; si baja, la ejecución falla y el despliegue también.
- **E2E**: las specs están en `cypress/e2e/*.cy.js` y corren contra el mock MSW del navegador.
- **Lint**: `npm run lint` debe terminar en 0. En VS Code, `.vscode/settings.json` aplica las correcciones de ESLint al guardar.

## Pruebas E2E

Ejecución: `npm run test:e2e` levanta el servidor en la raíz y corre Cypress sin interfaz. Para depurar, `npm run start:e2e` en una terminal y `npm run cy:open` en otra.

Reglas: el backend es el mock MSW del navegador (sin `cy.intercept`), sin esperas fijas, consultas de Testing Library y specs independientes entre sí.

Negative check: cada spec se prueba rompiendo la app a propósito; debe fallar por la razón esperada y volver a pasar al restaurarla.

| Spec | Recorrido | Negative check |
|---|---|---|
| `home.cy.js` | Home: encabezado, Inicio activo, 404 y service worker | Cambiar el texto del `h1` de la Home: falla al no encontrar el encabezado "Seguimiento de entrenamientos" |
| `browse-workouts.cy.js` | Catálogo: de Home al listado, filtro por categoría y aviso sin coincidencias | `filterWorkouts` ignora la categoría: la lista sigue con 10 tarjetas en lugar de 2 |
| `workout-detail.cy.js` | Detalle: ejercicios, series y repeticiones, descanso, calorías, ejercicio por tiempo y slug desconocido | `describeExerciseWork` escribe "reps" en vez de "repeticiones": no encuentra "3 × 12 repeticiones" |
| `empty-and-errors.cy.js` | Entrenamiento sin ejercicios y fallos simulados de REST (catálogo) y GraphQL (detalle) | `ExerciseList` sin el aviso de vacío: no encuentra "Este entrenamiento aún no tiene ejercicios.". El catálogo pinta el error como vacío: no encuentra el `alert` |
| `training-plan.cy.js` | Mi plan: agregar dos entrenamientos, contador del menú, resumen al marcar uno como hecho y persistencia al recargar | `writePlan` no guarda: tras recargar no aparece "1 / 2". `summarizePlan` suma los minutos de todos los ítems: no aparece "30 min" |
| `navigation.cy.js` | Navegación: 404 en dirección anidada con enlace de vuelta, atrás y adelante, URL directa a un detalle | Quitar la ruta `entrenamientos/:slug`: la URL directa deja de mostrar "HIIT express" (cae en la 404) |

## Calidad de código

Las reglas viven en `package.json` (`eslintConfig.rules`). `npm run lint` las revisa con cero advertencias permitidas.

| Regla | Qué exige |
|---|---|
| `eqeqeq` | Igualdad estricta. `==` convierte tipos y esconde bugs. |
| `no-var` | Sin `var`: el enlace no se escapa del bloque. |
| `prefer-const` | `const` cuando el enlace no se reasigna. |
| `curly` | Llaves en cada `if`, `else`, `for`, `while` y `do`. |
| `no-unused-vars` | Un nombre sin uso es un error. Un parámetro anterior a otro que sí se usa, y un hermano omitido al usar rest, pueden quedar sin uso. |
| `no-console` | La consola solo para reportar un error (`console.error`). Cualquier otro uso falla la revisión. |
| `capitalized-comments` | El primer comentario de un bloque empieza en mayúscula. La línea que sigue a otro comentario puede ir en minúscula. |
| `react/jsx-key` | Cada elemento repetido en una lista tiene clave. |
| `react/self-closing-comp` | Un elemento sin hijos se cierra en la misma etiqueta. |

La corrección automática corre al guardar un archivo JavaScript o JavaScript React: `.vscode/settings.json` tiene `source.fixAll.eslint` en `"always"` y el workspace recomienda la extensión ESLint (`dbaeumer.vscode-eslint`). Desde la terminal, la misma corrección es `npx eslint src cypress --fix`.

## Estructura

```
src/
  api/        cliente HTTP, ApiError y useRemoteData
  graphql/    cliente Apollo y consultas (`queries.js`)
  data/       semilla de entrenamientos compartida por REST y GraphQL
  workouts/   catálogo y detalle: páginas, componentes y lógica pura
  mocks/      handlers de MSW, escenarios para pruebas y retardos simulados
  routing/    tabla de rutas, ruta base y página 404
  shell/      layout principal y menú de secciones
  testing/    utilidades de prueba (renderWithProviders)
  ui/         componentes visuales compartidos
  home/       página de inicio
cypress/      pruebas E2E
```

## Integración continua y despliegue

- **Pruebas E2E** (`.github/workflows/e2e.yml`): en cada pull request y en `main` corre el lint y Cypress.
- **Publicar sitio** (`.github/workflows/deploy.yml`): en cada push a `main` revisa el estilo, corre las pruebas con cobertura, compila y publica `build/` en la rama `gh-pages`.

Para que GitHub Pages sirva el sitio, después del primer despliegue hay que ir a *Settings → Pages* y elegir *Deploy from a branch* con la rama `gh-pages` y la carpeta `/ (root)`.

## Cómo trabajamos

- Ramas por tarea desde `main` y commits convencionales (`feat:`, `fix:`, `chore:`…).
- TDD: primero la prueba, luego el código mínimo y después el refactor.
- El detalle de las convenciones está en [`CONTRIBUTING.md`](CONTRIBUTING.md).
