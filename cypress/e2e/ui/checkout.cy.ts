import { cartPage } from '../../pages/CartPage';
import { checkoutPage } from '../../pages/CheckoutPage';
import { productsPage } from '../../pages/ProductsPage';

describe('Checkout (E2E)', { tags: ['@e2e', '@regression'] }, () => {
  const fillCart = () => {
    productsPage.visit();
    productsPage.addToCart('Wireless Mouse').addToCart('Webcam HD');
  };

  it('sends a guest to the login page', () => {
    fillCart();
    cartPage.visit();
    cartPage.checkout();
    cy.location('pathname').should('eq', '/login');
  });

  it('sends a logged in user with an empty cart back to the cart', () => {
    cy.login();
    checkoutPage.visit();
    cy.location('pathname').should('eq', '/cart');
  });

  it('shows validation errors for empty delivery details', () => {
    cy.login();
    fillCart();
    cartPage.visit();
    cartPage.checkout();
    checkoutPage.placeOrder();
    cy.dataCy('name-error').should('be.visible');
    cy.dataCy('address-error').should('be.visible');
  });

  it('places an order and clears the cart', () => {
    cy.login();
    fillCart();
    cartPage.visit();
    cartPage.checkout();
    cy.dataCy('checkout-total').should('have.text', 'Order total: $85.40');
    cy.fixture('customer').then((customer) => {
      checkoutPage.fill(customer);
    });
    cy.intercept('POST', '/api/orders').as('createOrder');
    checkoutPage.placeOrder();
    cy.wait('@createOrder').then(({ request, response }) => {
      expect(request.headers).to.have.property('authorization').that.matches(/^Bearer /);
      expect(request.body.items).to.have.length(2);
      expect(response?.statusCode).to.eq(201);
    });
    cy.location('pathname').should('match', /^\/confirmation\/ORD-\d+$/);
    cy.dataCy('order-id').should('contain.text', 'placed');
    cy.dataCy('cart-count').should('have.text', '0');
  });

  it('shows the server message when an item is out of stock (stubbed 409)', () => {
    cy.login();
    fillCart();
    cartPage.visit();
    cartPage.checkout();
    cy.fixture('customer').then((customer) => {
      checkoutPage.fill(customer);
    });
    cy.intercept('POST', '/api/orders', { statusCode: 409, body: { error: 'Wireless Mouse is out of stock' } });
    checkoutPage.placeOrder();
    cy.dataCy('order-error').should('have.text', 'Wireless Mouse is out of stock');
    cy.location('pathname').should('eq', '/checkout');
  });
});
