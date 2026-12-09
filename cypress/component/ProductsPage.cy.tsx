import { ProductsPage } from '../../src/pages/ProductsPage';
import { monitor, mouse } from '../support/fixtures';

// Page-level component test: the network is stubbed with cy.intercept.
describe('ProductsPage component (network stubbed)', { tags: ['@component', '@regression'] }, () => {
  it('loads products from a stubbed API', () => {
    cy.intercept('GET', '/api/products*', [mouse, monitor]).as('getProducts');
    cy.mountWithProviders(<ProductsPage />);
    cy.wait('@getProducts');
    cy.get('[data-cy=product-card]').should('have.length', 2);
  });

  it('sends the search text to the API', () => {
    cy.intercept('GET', '/api/products*', [mouse, monitor]);
    cy.intercept('GET', '/api/products?q=Monitor', [monitor]).as('search');
    cy.mountWithProviders(<ProductsPage />);
    cy.get('[data-cy=search]').type('Monitor');
    cy.wait('@search').its('request.url').should('include', 'q=Monitor');
    cy.get('[data-cy=product-card]').should('have.length', 1);
    cy.get('[data-cy=product-name]').should('have.text', '27" Monitor');
  });

  it('shows an error when the API fails', () => {
    cy.intercept('GET', '/api/products*', { statusCode: 500, body: { error: 'Server is down' } });
    cy.mountWithProviders(<ProductsPage />);
    cy.get('[data-cy=products-error]').should('have.text', 'Server is down');
  });

  it('shows the loading state for a slow API', () => {
    cy.intercept('GET', '/api/products*', { delay: 800, body: [mouse] });
    cy.mountWithProviders(<ProductsPage />);
    cy.get('[data-cy=loading]').should('be.visible');
    cy.get('[data-cy=product-card]').should('have.length', 1);
  });

  it('updates the cart count when Add to cart is clicked', () => {
    cy.intercept('GET', '/api/products*', [mouse]);
    cy.clearLocalStorage();
    cy.mountWithProviders(<ProductsPage />);
    cy.get('[data-cy=add-to-cart]').click();
    cy.window().its('localStorage').invoke('getItem', 'cart').should('contain', 'Wireless Mouse');
  });
});
