import { productsPage } from '../../pages/ProductsPage';

describe('Products (E2E)', { tags: ['@e2e', '@regression'] }, () => {
  it('shows all products from the real API', () => {
    cy.intercept('GET', '/api/products*').as('getProducts');
    productsPage.visit();
    cy.wait('@getProducts').its('response.statusCode').should('eq', 200);
    productsPage.cards.should('have.length', 6);
  });

  it('filters products with the search box', () => {
    productsPage.visit();
    productsPage.search('mouse');
    productsPage.cards.should('have.length', 1).first().should('contain.text', 'Wireless Mouse');
  });

  it('shows a message when nothing matches', () => {
    productsPage.visit();
    productsPage.search('zzz');
    cy.dataCy('empty').should('have.text', 'No products found');
  });

  it('disables sold out products', () => {
    productsPage.visit();
    productsPage.cardByName('USB-C Hub').within(() => {
      cy.dataCy('sold-out').should('be.visible');
      cy.dataCy('add-to-cart').should('be.disabled');
    });
  });

  it('uses a fixture to stub the product list', () => {
    cy.intercept('GET', '/api/products*', { fixture: 'products.json' }).as('stubbed');
    productsPage.visit();
    cy.wait('@stubbed');
    productsPage.cards.should('have.length', 3);
  });

  it('shows the loading text for a slow API', () => {
    cy.intercept('GET', '/api/products*', { delay: 1000, fixture: 'products.json' });
    productsPage.visit();
    cy.dataCy('loading').should('be.visible');
    productsPage.cards.should('have.length', 3);
  });

  it('shows an error when the API fails', () => {
    cy.intercept('GET', '/api/products*', { statusCode: 503, body: { error: 'Service unavailable' } });
    productsPage.visit();
    cy.dataCy('products-error').should('have.text', 'Service unavailable');
  });

  it('adds a product and updates the header count', () => {
    productsPage.visit();
    productsPage.addToCart('Wireless Mouse').addToCart('Wireless Mouse').addToCart('Laptop Stand');
    cy.dataCy('cart-count').should('have.text', '3');
  });
});
