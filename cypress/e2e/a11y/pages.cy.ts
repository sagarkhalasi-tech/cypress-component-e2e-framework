import { checkPage } from '../../support/a11y';

// Accessibility checks with cypress-axe on every page of the app.
describe('Accessibility (axe)', { tags: ['@a11y', '@regression'] }, () => {
  it('login page has no serious violations', () => {
    cy.visit('/login');
    cy.dataCy('login-submit').should('be.visible');
    checkPage();
  });

  it('products page has no serious violations', () => {
    cy.visit('/products');
    cy.dataCy('product-card').should('have.length', 6);
    checkPage();
  });

  it('empty cart page has no serious violations', () => {
    cy.visit('/cart');
    cy.dataCy('cart-empty').should('be.visible');
    checkPage();
  });

  it('cart page with items has no serious violations', () => {
    cy.fixture('products').then((products) => {
      cy.visitWithCart('/cart', [{ product: products[0], quantity: 2 }]);
    });
    cy.dataCy('cart-item').should('have.length', 1);
    checkPage();
  });

  it('checkout page has no serious violations', () => {
    cy.login();
    cy.fixture('products').then((products) => {
      cy.visitWithCart('/checkout', [{ product: products[0], quantity: 1 }]);
    });
    cy.dataCy('place-order').should('be.visible');
    checkPage();
  });

  it('checkout form errors are announced and accessible', () => {
    cy.login();
    cy.fixture('products').then((products) => {
      cy.visitWithCart('/checkout', [{ product: products[0], quantity: 1 }]);
    });
    cy.dataCy('place-order').click();
    cy.get('[role=alert]').should('have.length', 2);
    checkPage();
  });
});
