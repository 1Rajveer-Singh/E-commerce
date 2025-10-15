import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:3000",
    viewportWidth: 1280,
    viewportHeight: 720,
    video: true,
    screenshotOnRunFailure: true,
    defaultCommandTimeout: 10000,
    requestTimeout: 15000,
    responseTimeout: 15000,
    specPattern: "cypress/e2e/**/*.cy.{js,jsx,ts,tsx}",
    supportFile: "cypress/support/e2e.js",
    fixturesFolder: "cypress/fixtures",
    screenshotsFolder: "cypress/screenshots",
    videosFolder: "cypress/videos",
    downloadsFolder: "cypress/downloads",
    chromeWebSecurity: false,
    modifyObstructiveCode: false,
    env: {
      apiUrl: "http://localhost:5000/api",
      coverage: false
    },
    retries: {
      runMode: 2,
      openMode: 0
    },
    experimentalStudio: true,
    experimentalMemoryManagement: true
  },
  component: {
    devServer: {
      framework: "vite",
      bundler: "vite"
    },
    specPattern: "src/**/*.cy.{js,jsx,ts,tsx}",
    supportFile: "cypress/support/component.js",
    viewportWidth: 1280,
    viewportHeight: 720
  }
});