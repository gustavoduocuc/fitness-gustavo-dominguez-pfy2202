# Cómo contribuir

Convenciones que seguimos en el equipo para mantener el proyecto ordenado y con calidad pareja.

## Idioma

- El código (variables, funciones, componentes, archivos) va en inglés.
- Los comentarios y la documentación van en español neutro.

## Ramas y commits

- Cada tarea se trabaja en una rama creada desde `main`, con el formato `<tipo>/<descripcion-corta>` (por ejemplo `feat/registro-sesiones` o `fix/total-semanal`).
- Los commits siguen [Conventional Commits](https://www.conventionalcommits.org/): `feat`, `fix`, `refactor`, `test`, `chore`, `docs` o `style`, con una descripción breve en imperativo (`feat(sessions): add weekly total`).
- Commits pequeños: uno por cada prueba que pasa a verde y otro por cada refactor.
- Los mensajes de commit y las descripciones de PR no llevan líneas `Co-authored-by` ni otras líneas de atribución. Antes de cada push, `git log --format=%B | grep -i co-authored` no debe devolver nada.
- Nada se sube directo a `main`: todo entra por pull request.

## Pruebas

- **TDD**: primero la prueba que falla, luego el código mínimo para que pase y después el refactor. Avanzamos de adentro hacia afuera: lógica pura, hooks y providers, componentes, páginas y rutas.
- **La red se simula solo con MSW**: handlers por defecto en `src/mocks/handlers.js` y escenarios puntuales de `src/mocks/scenarios.js` con `server.use(...)`. Para renderizar usamos `renderWithProviders` (`src/testing`). No se mockea `fetch`, `ApolloClient` ni módulos propios con `jest.mock`.
- Consultas de React Testing Library por rol, label o texto; evitamos los `data-testid`.
- Si una prueba falla, se corrige el código, no la prueba.

## Calidad

- **Cobertura ≥ 90 %** en sentencias, funciones y líneas: `npm test -- --watchAll=false --coverage`. Si baja del umbral, la ejecución falla.
- **Lint en 0**: `npm run lint` no admite errores ni advertencias. Si alguna vez hace falta un `eslint-disable`, va en una sola línea, nombra la regla y lleva un comentario que explique por qué.
- **E2E con Cypress**: cada recorrido importante tiene su spec en `cypress/e2e/*.cy.js`; se ejecutan con `npm run test:e2e`.

## Antes de abrir un pull request

```bash
npm run lint
npm test -- --watchAll=false --coverage
npm run test:e2e
npm run build
```

En cada PR, CI ejecuta el lint y Cypress; al hacer merge a `main`, ejecuta las pruebas con cobertura y publica el sitio.
