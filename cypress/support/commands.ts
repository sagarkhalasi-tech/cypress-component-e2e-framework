import type { Product } from '../../src/types';

interface LoginResponse {
  token: string;
  user: { email: string; name: string };
}

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Cypress {
    interface Chainable {
      /** Select an element by its data-cy attribute. */
      dataCy(value: string): Chainable<JQuery<HTMLElement>>;
      /** Log in through the API and keep the session between tests (fast). */
      login(email?: string, password?: string): Chainable<void>;
      /** Open a page with a ready cart by writing localStorage before load (app action, no clicks). */
      visitWithCart(path: string, lines: { product: Product; quantity: number }[]): Chainable<Cypress.AUTWindow>;
      /** Clear orders on the mock API so tests start clean. */
      resetApi(): Chainable<void>;
    }
  }
}

Cypress.Commands.add('dataCy', (value: string) => cy.get(`[data-cy=${value}]`));

Cypress.Commands.add('login', (email = 'qa@example.com', password = 'Password123!') => {
  cy.session(
    ['login', email],
    () => {
      cy.request<LoginResponse>('POST', '/api/login', { email, password }).then(({ body }) => {
        window.localStorage.setItem('token', JSON.stringify(body.token));
        window.localStorage.setItem('user', JSON.stringify(body.user));
      });
    },
    {
      validate: () => {
        expect(window.localStorage.getItem('token'), 'saved token').to.be.a('string');
      },
    },
  );
});

Cypress.Commands.add('visitWithCart', (path, lines) =>
  cy.visit(path, {
    onBeforeLoad: (win) => {
      win.localStorage.setItem('cart', JSON.stringify(lines));
    },
  }),
);

Cypress.Commands.add('resetApi', () => {
  cy.request('POST', '/api/reset').its('status').should('eq', 200);
});

export {};
