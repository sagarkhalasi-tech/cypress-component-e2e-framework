import './commands';

// Ignore nothing silently: app errors should fail the test.
beforeEach(() => {
  cy.resetApi();
});
