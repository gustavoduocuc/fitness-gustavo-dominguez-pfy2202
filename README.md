# Entrenamientos

App web para armar tu rutina: exploras un catálogo de entrenamientos, filtras por categoría y duración, abres el detalle con sus ejercicios y sumas sesiones a tu plan semanal, que queda guardado en el navegador.

Sitio publicado: <https://gustavoduocuc.github.io/fitness-gustavo-dominguez-pfy2202>

## Qué hace la app

- **Inicio**: una bienvenida con algunos entrenamientos destacados y un acceso al catálogo.
- **Catálogo** (`/entrenamientos`): la lista completa con filtros por categoría y duración. Si nada coincide, lo dice; si el servicio falla, muestra un aviso.
- **Detalle** (`/entrenamientos/:slug`): duración, nivel, calorías, equipamiento y la lista de ejercicios con series, repeticiones o tiempo, y descanso. Desde aquí se agrega el entrenamiento al plan.
- **Mi plan** (`/mi-plan`): los entrenamientos elegidos, con un resumen de completados, minutos y calorías. Puedes marcar cada uno como hecho, quitarlo o vaciar el plan. Todo persiste en `localStorage`.

No hay backend real: el catálogo sale de una API REST y el detalle de una API GraphQL, y las dos las simula [MSW](https://mswjs.io/) en el navegador, también en el sitio publicado.

## Capturas

| Catálogo | Detalle | Mi plan |
|---|---|---|
| ![Catálogo en escritorio](docs/images/app-desktop-list.png) | ![Detalle en escritorio](docs/images/app-desktop-detail.png) | ![Mi plan en escritorio](docs/images/app-desktop-plan.png) |

En el celular el menú baja a una barra inferior y las tarjetas pasan a una columna:

| Catálogo | Detalle | Mi plan |
|---|---|---|
| ![Catálogo en móvil](docs/images/app-mobile-list.png) | ![Detalle en móvil](docs/images/app-mobile-detail.png) | ![Mi plan en móvil](docs/images/app-mobile-plan.png) |

## Cómo correrla

Necesitas Node.js 22 (está en `.nvmrc`, así que con nvm basta con `nvm use`) y npm.

```bash
npm install
npm start
```

La app queda en <http://localhost:3000/fitness-gustavo-dominguez-pfy2202/>. La ruta base sale del `homepage` de `package.json`, igual que en GitHub Pages. Si prefieres servirla en la raíz, `npm run start:e2e` levanta lo mismo en <http://localhost:3000>.

| Comando | Para qué |
|---|---|
| `npm start` | Servidor de desarrollo |
| `npm test` | Jest en modo observación |
| `npm run test:coverage` | Toda la suite de Jest una vez, con cobertura |
| `npm run lint` | ESLint sobre `src` y `cypress`, sin advertencias permitidas |
| `npm run test:e2e` | Levanta el servidor y corre Cypress sin interfaz |
| `npm run cy:open` | Cypress interactivo (con `npm run start:e2e` corriendo en otra terminal) |
| `npm run build` | Build de producción en `build/` |

Para apagar la API simulada, copia `.env.example` a `.env.local` y descomenta `REACT_APP_USE_MOCKS=false`.

Para ver cómo se comporta la app cuando un servicio falla, en la consola del navegador ejecuta `localStorage.setItem('mockFail', 'workouts')` (catálogo) o `localStorage.setItem('mockFail', 'graphql')` (detalle) y recarga. Solo funciona fuera de producción.

## Arquitectura

```mermaid
flowchart LR
  subgraph React["React (páginas y componentes)"]
    Home[HomePage]
    List[WorkoutsPage]
    Detail[WorkoutDetailPage]
    Plan[MyPlanPage]
  end

  subgraph api["src/api"]
    Remote[useRemoteData] --> Http[getJson + fetch]
  end

  subgraph gql["src/graphql"]
    Query[useQuery GetWorkoutDetail] --> Apollo[Apollo Client]
  end

  subgraph MSW["MSW (src/mocks/handlers.js)"]
    Rest["GET /api/workouts<br/>GET /api/categories"]
    Graph["query GetWorkoutDetail"]
  end

  Data[("src/data/workouts.js")]
  Storage[("localStorage")]

  Home --> Remote
  List --> Remote
  Detail --> Query
  Plan --> Storage
  Http --> Rest
  Apollo --> Graph
  Rest --> Data
  Graph --> Data
```

- `src/api` es un cliente `fetch` chico: `getJson` convierte las respuestas 4xx/5xx en un `ApiError` con el mensaje del servidor, y `useRemoteData` maneja carga, error y cancelación con `AbortController`.
- `src/graphql` crea el cliente Apollo y define la query. El cliente se crea recién cuando el worker de MSW está activo, así ninguna consulta sale antes de tiempo (`src/index.js`).
- `src/mocks` tiene los handlers que comparten el navegador (`browser.js`) y Jest (`server.js`), más fábricas de escenarios (`scenarios.js`) para pruebas puntuales: falla, lista vacía, respuesta lenta o que nunca llega.
- `src/data/workouts.js` es la semilla única que usan los dos handlers.
- El plan vive en un `PlanProvider` con reducer propio y se guarda en `localStorage`.

El resto del código está organizado por funcionalidad:

```
src/
  api/        cliente HTTP, ApiError y useRemoteData
  graphql/    cliente Apollo y queries
  data/       semilla de entrenamientos
  workouts/   catálogo y detalle: páginas, componentes y lógica pura
  plan/       Mi plan: provider, almacenamiento, resumen y página
  mocks/      handlers de MSW, escenarios y retardos simulados
  routing/    tabla de rutas, ruta base, rutas estáticas y página 404
  shell/      layout y menú de secciones
  ui/         componentes visuales compartidos
  home/       página de inicio
  testing/    renderWithProviders y polyfills para Jest
cypress/      pruebas E2E
```

## Rutas

| Ruta | Página | Fuente de datos |
|---|---|---|
| `/` | Inicio con destacados | REST `GET /api/workouts` |
| `/entrenamientos` | Catálogo con filtros | REST `GET /api/workouts` |
| `/entrenamientos/:slug` | Detalle con ejercicios | GraphQL `GetWorkoutDetail` |
| `/mi-plan` | Plan y resumen | `localStorage` |
| `*` | No encontrado, dentro del layout | — |

La tabla vive en `src/routing/routes.js` (React Router 7, modo data router). En GitHub Pages cada ruta conocida tiene su propio `index.html` (lo genera `scripts/copy-spa-fallback.js` después del build), así una recarga o un enlace directo responden 200. Cualquier otra dirección cae en `404.html`, que carga la app y muestra la página de no encontrado.

## API REST y GraphQL

| | REST (`/api/*`) | GraphQL (`/graphql`) |
|---|---|---|
| Se usa para | Catálogo y destacados | Detalle de un entrenamiento con sus ejercicios |
| Cliente | `getJson` + `useRemoteData` | Apollo Client + `useQuery` |
| Qué devuelve | Lo que decide el servidor (la lista completa) | Solo los campos que pide la query |
| Errores | HTTP 4xx/5xx con `{ message }` | `errors[]` con `extensions.code`, aunque el HTTP sea 200 |
| Handler MSW | `http.get('/api/workouts')`, `http.get('/api/categories')` | `graphql.query('GetWorkoutDetail')` |

### REST: lista de entrenamientos

```http
GET /api/workouts
```

```json
[
  {
    "id": "w1",
    "slug": "carrera-suave",
    "title": "Carrera suave",
    "durationMinutes": 30,
    "category": "cardio",
    "level": "principiante",
    "caloriesBurned": 250,
    "equipment": [],
    "summary": "Trote continuo a ritmo conversacional para activar el sistema cardiovascular.",
    "exercises": [
      { "name": "Trote", "sets": 1, "reps": null, "durationSeconds": 1800, "restSeconds": 0, "muscleGroup": "piernas" }
    ]
  }
]
```

La respuesta real trae los 10 entrenamientos de la semilla. Si el servicio falla, responde `500` con `{ "message": "No se pudieron cargar los entrenamientos." }`. `GET /api/categories` devuelve las categorías ordenadas (`["cardio", "flexibilidad", "fuerza", "HIIT", "movilidad"]`).

### GraphQL: detalle de un entrenamiento

```http
POST /graphql
Content-Type: application/json
```

```json
{
  "operationName": "GetWorkoutDetail",
  "query": "query GetWorkoutDetail($slug: String!) { workoutDetail(slug: $slug) { id title category level durationMinutes caloriesBurned equipment exercises { name sets reps durationSeconds restSeconds muscleGroup } } }",
  "variables": { "slug": "fuerza-full-body" }
}
```

```json
{
  "data": {
    "workoutDetail": {
      "id": "w2",
      "title": "Fuerza full body",
      "category": "fuerza",
      "level": "intermedio",
      "durationMinutes": 45,
      "caloriesBurned": 320,
      "equipment": ["mancuernas", "banda elástica"],
      "exercises": [
        { "name": "Sentadilla", "sets": 3, "reps": 12, "durationSeconds": null, "restSeconds": 60, "muscleGroup": "piernas" },
        { "name": "Flexiones", "sets": 3, "reps": 10, "durationSeconds": null, "restSeconds": 60, "muscleGroup": "pecho" },
        { "name": "Remo", "sets": 3, "reps": 12, "durationSeconds": null, "restSeconds": 60, "muscleGroup": "espalda" }
      ]
    }
  }
}
```

Con un slug que no existe, la respuesta es `{ "data": { "workoutDetail": null }, "errors": [{ "message": "No encontramos ese entrenamiento.", "extensions": { "code": "NOT_FOUND" } }] }` y la página muestra el aviso de no encontrado.

## Pruebas

```mermaid
flowchart TB
  E2E["E2E con Cypress<br/>6 specs · 20 tests<br/>recorridos completos en el navegador"]
  Comp["Componentes e integración con RTL<br/>30 suites · 120 tests<br/>páginas, filtros, detalle, plan, rutas"]
  Unit["Unitarias con Jest<br/>22 suites · 93 tests<br/>lógica pura, handlers, cliente HTTP"]
  Unit --> Comp --> E2E
```

- **Unitarias** (Jest): funciones puras como `filterWorkouts`, `summarizePlan`, `describeExerciseWork` o `planStorage`, los handlers de MSW y el cliente HTTP.
- **Componentes e integración** (React Testing Library): se renderiza con `renderWithProviders` (router + Apollo reales) y se interactúa como lo haría una persona: elegir un filtro, abrir un detalle, agregar al plan, marcar como hecho. Las consultas van por rol, label o texto.
- **E2E** (Cypress): recorridos completos contra la app corriendo, con MSW del navegador como backend.

En las tres capas la red se simula solo con MSW. Nada de `jest.mock` sobre `fetch`, Apollo o módulos propios, ni `cy.intercept`. Cada prueba vive junto al código que prueba (`WorkoutCard/WorkoutCard.js` y `WorkoutCard/WorkoutCard.test.js`).

| Tipo | Cómo se corre |
|---|---|
| Unitarias y de componentes | `npm test` (modo observación) o `npm run test:coverage` (una vez, con cobertura) |
| E2E sin interfaz | `npm run test:e2e` |
| E2E interactivo | `npm run start:e2e` en una terminal y `npm run cy:open` en otra |

### Cobertura

El umbral es 90 % en sentencias, funciones y líneas (`coverageThreshold` en `package.json`). Si baja, Jest falla y el sitio no se publica. Hoy está así:

| Métrica | Cubierto | % |
|---|---|---|
| Sentencias | 301 / 301 | 100 % |
| Ramas | 155 / 155 | 100 % |
| Funciones | 120 / 120 | 100 % |
| Líneas | 297 / 297 | 100 % |

### E2E

| Spec | Qué recorre |
|---|---|
| `home.cy.js` | Encabezado de la Home, Inicio marcado en el menú, 404 con vuelta al inicio y registro del service worker |
| `browse-workouts.cy.js` | De la Home al catálogo, filtro por categoría, aviso sin coincidencias e íconos de categoría |
| `workout-detail.cy.js` | Detalle con datos y ejercicios, ejercicio por tiempo y slug desconocido |
| `training-plan.cy.js` | Agregar dos entrenamientos, contador del menú, resumen al marcar uno como hecho y persistencia al recargar |
| `empty-and-errors.cy.js` | Entrenamiento sin ejercicios y fallas simuladas del catálogo (REST) y del detalle (GraphQL) |
| `navigation.cy.js` | 404 anidado, atrás y adelante del navegador y URL directa a un detalle |

Cada spec se validó rompiendo la app a propósito (por ejemplo, que `filterWorkouts` ignore la categoría) para confirmar que falla por la razón correcta. Las capturas de las ejecuciones están en [`docs/testing-evidence.md`](docs/testing-evidence.md).

## Calidad de código

ESLint parte de `react-app` y `react-app/jest` y suma estas reglas (en `package.json`, `eslintConfig.rules`). `npm run lint` corre con `--max-warnings=0`, así que una advertencia también rompe el build de CI.

| Regla | Qué exige |
|---|---|
| `eqeqeq` | Igualdad estricta: `==` convierte tipos y esconde bugs |
| `no-var` | Nada de `var` |
| `prefer-const` | `const` si el valor no se reasigna |
| `curly` | Llaves en todo `if`, `else`, `for`, `while` y `do` |
| `no-unused-vars` | Sin variables sin usar (se permiten parámetros previos a uno usado y hermanos omitidos con rest) |
| `no-console` | Solo `console.error` |
| `no-debugger` | Sin `debugger` olvidados |
| `capitalized-comments` | Los comentarios empiezan en mayúscula |
| `react/jsx-key` | Cada elemento de una lista tiene `key` |
| `react/self-closing-comp` | Los elementos sin hijos se cierran solos |

Las specs de Cypress suman `eslint-plugin-cypress` (`cypress/.eslintrc.json`).

**Autofix**: en VS Code o Cursor, `.vscode/settings.json` aplica `source.fixAll.eslint` al guardar, y el workspace recomienda la extensión de ESLint. Desde la terminal: `npx eslint src cypress --fix`.

## CI/CD

```mermaid
flowchart LR
  subgraph PR["Pull request · ci.yml"]
    direction LR
    L1[Lint] --> T1[Jest + cobertura] --> E1[Cypress E2E]
  end
  subgraph Main["Push a main · deploy.yml"]
    direction LR
    L2[Lint] --> T2[Jest + cobertura] --> B2[Build] --> E2[Cypress E2E] --> D2[Deploy a gh-pages]
  end
  PR -- merge --> Main
```

- **Integración continua** (`.github/workflows/ci.yml`): en cada pull request corre el lint, Jest con cobertura y Cypress. Si alguno falla, el PR queda en rojo.
- **Publicar sitio** (`.github/workflows/deploy.yml`): en cada push a `main` repite lint y cobertura, compila con la ruta base de GitHub Pages, corre Cypress y recién entonces publica `build/` en la rama `gh-pages`.

GitHub Pages está configurado para servir la rama `gh-pages` desde la raíz (*Settings → Pages → Deploy from a branch*).

## Cómo trabajamos

Ramas por tarea desde `main`, commits convencionales y TDD de adentro hacia afuera. El detalle está en [`CONTRIBUTING.md`](CONTRIBUTING.md).
