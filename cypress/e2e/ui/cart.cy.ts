import { cartPage } from '../../pages/CartPage';
import { productsPage } from '../../pages/ProductsPage';

describe('Cart (E2E)', { tags: ['@e2e', '@regression'] }, () => {
  it('shows an empty cart message', () => {
    cartPage.visit();
    cy.dataCy('cart-empty').should('be.visible');
    cy.dataCy('checkout').should('be.disabled');
  });

  it('adds products from the list and shows the right total', () => {
    productsPage.visit();
    productsPage.addToCart('Wireless Mouse').addToCart('Mechanical Keyboard');
    cartPage.visit();
    cartPage.items.should('have.length', 2);
    cartPage.total.should('have.text', 'Total: $115.49');
  });

  it('changes quantity with + and -', () => {
    productsPage.visit();
    productsPage.addToCart('Wireless Mouse');
    cartPage.visit();
    cartPage.increase('Wireless Mouse').increase('Wireless Mouse');
    cartPage.total.should('have.text', 'Total: $76.50');
    cartPage.decrease('Wireless Mouse');
    cartPage.total.should('have.text', 'Total: $51.00');
  });

  it('removes an item when quantity goes to 0', () => {
    productsPage.visit();
    productsPage.addToCart('Laptop Stand');
    cartPage.visit();
    cartPage.decrease('Laptop Stand');
    cy.dataCy('cart-empty').should('be.visible');
  });

  it('removes an item with the Remove button', () => {
    productsPage.visit();
    productsPage.addToCart('Webcam HD').addToCart('Laptop Stand');
    cartPage.visit();
    cartPage.remove('Webcam HD');
    cartPage.items.should('have.length', 1).and('contain.text', 'Laptop Stand');
  });

  it('keeps the cart after a page reload', () => {
    productsPage.visit();
    productsPage.addToCart('Wireless Mouse');
    cy.reload();
    cy.dataCy('cart-count').should('have.text', '1');
  });

  it('can start from a seeded cart (app action)', () => {
    cy.fixture('products').then((products) => {
      cy.visitWithCart('/cart', [{ product: products[2], quantity: 2 }]);
    });
    cartPage.total.should('have.text', 'Total: $438.00');
  });
});
