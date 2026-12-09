import 'cypress-axe';
import type { Result } from 'axe-core';

/** Print every accessibility violation to the terminal as a table. */
export function logViolations(violations: Result[]) {
  cy.task('log', `${violations.length} accessibility violation(s) found`);
  cy.task(
    'table',
    violations.map(({ id, impact, description, nodes }) => ({
      id,
      impact,
      description,
      nodes: nodes.length,
    })),
  );
}

/** Check the page with axe. Fails on serious and critical problems. */
export function checkPage() {
  cy.injectAxe();
  cy.checkA11y(undefined, { includedImpacts: ['critical', 'serious'] }, logViolations);
}
