const { defineConfig } = require('cypress');

module.exports = defineConfig({
  // En CI el servidor de desarrollo arranca en frío y la máquina es más lenta: más margen y reintentos solo en `cypress run`.
  defaultCommandTimeout: 10000,
  retries: { runMode: 2, openMode: 0 },
  e2e: {
    baseUrl: 'http://localhost:3000',
    video: false,
    screenshotOnRunFailure: true,
    viewportWidth: 1280,
    viewportHeight: 800,
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
  },
});
