const { defineConfig } = require("cypress");

module.exports = defineConfig({
  retries: 0,
  // headless: false,
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    baseUrl: `http://localhost:3000/`,
    watchForFileChanges: false, // Отключение автоматического перезапуска
  },
  env: {
    device: "desktop",
    // screenshotsFolder: "cypress/screenshots/laptop",
    // videosFolder: "cypress/videos/laptop"
  }
});