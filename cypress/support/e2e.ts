import 'cypress-mochawesome-reporter/register';
import { register as registerGrep } from '@cypress/grep';
import './commands';

registerGrep();

// Fail early with a clear message if the local app is not running.
before(() => {
  cy.request(`${Cypress.expose('apiUrl')}/health`).its('status').should('eq', 200);
});

// Every test starts with clean orders on the mock API.
beforeEach(() => {
  cy.resetApi();
});
