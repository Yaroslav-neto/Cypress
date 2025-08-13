const { defineConfig } = require("cypress");

module.exports = defineConfig({
  retries: 0,
  e2e: {
    setupNodeEvents(on, config) {
    },
    baseUrl: "http://localhost:3000/",
    watchForFileChanges: false
  },
  viewportWidth: 1366,
  viewportHeight: 768,
  env: {
    device: "laptop",
    // screenshotsFolder: "cypress/screenshots/laptop",
    // videosFolder: "cypress/videos/laptop"
  }
});