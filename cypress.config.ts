import { defineConfig } from 'cypress';

export default defineConfig({
  retries: { runMode: 2, openMode: 0 },
  video: true,
  screenshotOnRunFailure: true,
  component: {
    devServer: { framework: 'react', bundler: 'vite' },
    specPattern: 'cypress/component/**/*.cy.tsx',
    supportFile: 'cypress/support/component.ts',
    indexHtmlFile: 'cypress/support/component-index.html',
  },
});
