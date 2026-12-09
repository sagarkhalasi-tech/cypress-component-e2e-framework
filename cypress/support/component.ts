import 'cypress-mochawesome-reporter/register';
import { register as registerGrep } from '@cypress/grep';
import { mount } from 'cypress/react';
import { MemoryRouter } from 'react-router-dom';
import { createElement } from 'react';
import type { ReactNode } from 'react';
import { ShopProvider } from '../../src/state/shop';
import '../../src/styles.css';

registerGrep();

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Cypress {
    interface Chainable {
      /** Mount a component with the shop state and a router around it. */
      mount: typeof mount;
      mountWithProviders(component: ReactNode, route?: string): Chainable;
    }
  }
}

Cypress.Commands.add('mount', mount);

Cypress.Commands.add('mountWithProviders', (component: ReactNode, route = '/') =>
  mount(
    createElement(
      MemoryRouter,
      { initialEntries: [route] },
      createElement(ShopProvider, null, component),
    ),
  ),
);
