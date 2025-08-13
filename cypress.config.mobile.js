const { defineConfig } = require("cypress");

module.exports = defineConfig({
  retries: 0,
  e2e: {
    setupNodeEvents(on, config) {
    },
    baseUrl: "http://localhost:3000/",
    watchForFileChanges: false
  },
  viewportWidth: 360,
  viewportHeight: 640,
  env: {
    device: "mobile",
    isTouch: true, // Флаг для тач-устройств
    // screenshotsFolder: "cypress/screenshots/mobile",
    // videosFolder: "cypress/videos/mobile"
  }
});