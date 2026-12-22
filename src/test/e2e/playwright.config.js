const { defineConfig } = require('@playwright/test')

module.exports = defineConfig({
  testDir: '.',
  testMatch: '**/*.spec.js',
  outputDir: '../../../target/preview-tests',
  workers: 1,
  timeout: 30000,
  use: {
    browserName: 'chromium',
    viewport: { width: 1200, height: 900 },
    launchOptions: { executablePath: process.env.AAC_TEST_CHROME },
  },
})
