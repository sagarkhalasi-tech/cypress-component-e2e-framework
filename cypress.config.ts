import { defineConfig } from 'cypress';
import { plugin as grepPlugin } from '@cypress/grep/plugin';
import mochawesome from 'cypress-mochawesome-reporter/plugin';
import { readFileSync } from 'node:fs';
import path from 'node:path';

// Pick the environment with CYPRESS_ENV=local|ci|staging (default: local).
const envName = process.env.CYPRESS_ENV ?? 'local';
const envConfig = JSON.parse(readFileSync(path.join(process.cwd(), 'cypress', 'config', `${envName}.json`), 'utf8'));

const reporterFor = (type: 'e2e' | 'component') => ({
  reportDir: `cypress/reports/${type}`,
  reportPageTitle: `Cypress ${type} report (${envName})`,
  charts: true,
  embeddedScreenshots: true,
  inlineAssets: true,
  saveAllAttempts: false,
});

export default defineConfig({
  retries: envConfig.retries,
  video: true,
  screenshotOnRunFailure: true,
  reporter: 'cypress-mochawesome-reporter',
  expose: {
    ...envConfig.expose,
    grepFilterSpecs: true, // do not even open specs without matching tags
  },
  e2e: {
    baseUrl: envConfig.baseUrl,
    specPattern: 'cypress/e2e/**/*.cy.ts',
    supportFile: 'cypress/support/e2e.ts',
    defaultCommandTimeout: 6000,
    setupNodeEvents(on, config) {
      mochawesome(on);
      grepPlugin(config);
      on('task', {
        log(message: string) {
          console.log(message);
          return null;
        },
        table(rows: unknown[]) {
          console.table(rows);
          return null;
        },
      });
      config.reporterOptions = reporterFor('e2e');
      return config;
    },
  },
  component: {
    devServer: { framework: 'react', bundler: 'vite' },
    specPattern: 'cypress/component/**/*.cy.tsx',
    supportFile: 'cypress/support/component.ts',
    indexHtmlFile: 'cypress/support/component-index.html',
    setupNodeEvents(on, config) {
      mochawesome(on);
      grepPlugin(config);
      on('task', {
        log(message: string) {
          console.log(message);
          return null;
        },
        table(rows: unknown[]) {
          console.table(rows);
          return null;
        },
      });
      config.reporterOptions = reporterFor('component');
      return config;
    },
  },
});
