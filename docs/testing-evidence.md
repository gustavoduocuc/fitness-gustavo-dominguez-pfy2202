# Evidencia de pruebas

Ejecuciones de referencia para la entrega, tomadas sobre la rama `docs/entrega` con Node 24 y Cypress 16.5 (Electron headless). Para reproducirlas basta con los comandos de cada sección.

## Resumen

| Verificación | Comando | Resultado |
|---|---|---|
| Lint | `npm run lint` | 0 errores, 0 advertencias (`--max-warnings=0`) |
| Jest con cobertura | `npm run test:coverage` | 52 suites, 212 tests, todo en verde |
| Cobertura | `npm run test:coverage` | 100 % en sentencias (301/301), ramas (155/155), funciones (120/120) y líneas (297/297) |
| Cypress | `npm run test:e2e` | 6 specs, 20 tests, todo en verde |
| Build | `CI=true PUBLIC_URL=/fitness-gustavo-dominguez-pfy2202 npm run build` | Build sin advertencias; `index.html` en las 12 rutas conocidas más `404.html` |

## Cobertura

`npm run test:coverage` en la terminal (filas por carpeta y resumen de Jest):

![Tabla de cobertura de Jest en la terminal](images/coverage-terminal.png)

Reporte HTML que genera Jest en `coverage/lcov-report/index.html`:

![Reporte HTML de cobertura](images/coverage-report.png)

El umbral está en `package.json:124` (`coverageThreshold`: 90 % en `statements`, `functions` y `lines`). Si no se cumple, Jest termina con error y el workflow de despliegue se detiene.

## Cypress: `cypress run`

`npm run test:e2e` levanta el servidor con `start-server-and-test` y corre `cypress run`:

![Salida de cypress run con las 6 specs en verde](images/cypress-run.png)

## Cypress: `cy:open`

![Cypress en modo interactivo](images/cypress-open.png)

Para tomar esta captura:

1. En una terminal: `npm run start:e2e` y esperar a que diga *Compiled successfully* (la app queda en <http://localhost:3000>).
2. En otra terminal: `npm run cy:open`.
3. En la ventana de Cypress, elegir **E2E Testing** y luego **Electron** (o Chrome) y **Start E2E Testing**.
4. En la lista de specs, abrir `training-plan.cy.js` (es la que mejor muestra el flujo: catálogo, detalle, plan y recarga).
5. Cuando los 3 tests queden en verde, capturar la ventana completa con el panel de comandos a la izquierda y la app a la derecha, y guardarla como `docs/images/cypress-open.png`.

## Pruebas de componentes con RTL

Las interacciones se hacen con `userEvent` y las consultas por rol o label. La red pasa por MSW.

| Componente | Archivo | Qué se prueba |
|---|---|---|
| Filtros | `src/workouts/WorkoutFilters/WorkoutFilters.test.js:29-58` | Cambiar categoría y duración avisa al padre; elegir "Todas" y "Cualquiera" limpia los filtros |
| Catálogo | `src/workouts/WorkoutsPage/WorkoutsPage.test.js:56-79` | Filtrar por categoría y duración sobre los datos de `/api/workouts`; aviso cuando nada coincide |
| Catálogo (estados) | `src/workouts/WorkoutsPage/WorkoutsPage.test.js:20-45` | Carga, error 500 y lista vacía con `server.use(...)` |
| Detalle | `src/workouts/WorkoutDetailPage/WorkoutDetailPage.test.js:26-122` | Datos y ejercicios por GraphQL, slug desconocido, error, carga, sin ejercicios, cambio de slug sin mostrar el anterior y agregar al plan |
| Navegación | `src/workouts/workoutNavigation.test.js:6-22` | Desde una tarjeta de la Home o del catálogo se llega al detalle |
| Plan | `src/plan/MyPlanPage/MyPlanPage.test.js:11-118` | Estado vacío, resumen, marcar como hecho y deshacer, quitar un ítem y vaciar el plan |
| Provider del plan | `src/plan/PlanProvider.test.js:48-111` | Agregar, persistir tras desmontar, `localStorage` corrupto y uso fuera del provider |
| Menú | `src/shell/sectionMenu.test.js:16-103` | Sección activa por ruta y contador accesible del plan |

## MSW en todas las integraciones

En Jest, `src/setupTests.js:6` arranca el servidor con `onUnhandledRequest: 'error'`: cualquier petición sin handler hace fallar la prueba. En el navegador, `src/index.js` arranca el worker antes de crear el cliente Apollo. No hay `jest.mock` ni `cy.intercept` en el repositorio (`rg -n "jest.mock|cy.intercept" src cypress` no devuelve resultados).

| Endpoint u operación | Consumidor | Handler | Pruebas |
|---|---|---|---|
| `GET /api/workouts` | `src/workouts/workoutsApi.js:3` (`HomePage`, `WorkoutsPage`) | `src/mocks/handlers.js:28` | `src/mocks/handlers.test.js:12,36,48`; `src/workouts/workoutsApi.test.js:8,20,42`; `src/workouts/WorkoutsPage/WorkoutsPage.test.js:20-79`; `src/home/HomePage/HomePage.test.js:21-59`; E2E `browse-workouts.cy.js`, `empty-and-errors.cy.js:19` |
| `GET /api/categories` | `src/workouts/workoutsApi.js:7` | `src/mocks/handlers.js:38` | `src/mocks/handlers.test.js:28`; `src/workouts/workoutsApi.test.js:14,31` |
| GraphQL `GetWorkoutDetail` | `src/workouts/useWorkoutDetail.js:7` (`WorkoutDetailPage`) | `src/mocks/handlers.js:42` | `src/mocks/handlers.test.js:78-140`; `src/workouts/useWorkoutDetail.test.js:20-33`; `src/workouts/WorkoutDetailPage/WorkoutDetailPage.test.js:26-122`; `src/graphql/apollo.test.js:20`; E2E `workout-detail.cy.js`, `empty-and-errors.cy.js:10` |

`GET /api/categories` está expuesto y probado, pero hoy ninguna página lo consume: los filtros derivan las categorías de la lista ya cargada.

Escenarios puntuales disponibles en `src/mocks/scenarios.js`: `restFailsWith`, `restRespondsEmpty`, `graphqlFailsWith`, `neverResponds` y `respondsSlowly`.

## Sitio publicado: consola, móvil y escritorio

Se recorrió el catálogo, un filtro, el detalle, "Agregar a mi plan" y Mi plan, más la apertura directa de `/entrenamientos/hiit-express`, en 375 × 812 y 1280 × 720. En cada paso se verificó que no hubiera llamadas a `console.error` ni `console.warn` y que el documento no desbordara en horizontal.

Antes de esta rama, abrir un enlace directo o recargar en `/entrenamientos/...` o `/mi-plan` respondía **HTTP 404**: GitHub Pages servía `404.html` como respaldo, la app se veía bien, pero el navegador registraba "Failed to load resource: 404" en la consola. Ahora `scripts/copy-spa-fallback.js` escribe un `index.html` por cada ruta conocida (`src/routing/listStaticRoutes.js`), y esas direcciones responden 200.
