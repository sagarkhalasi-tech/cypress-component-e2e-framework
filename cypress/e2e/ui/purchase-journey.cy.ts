import { cartPage } from '../../pages/CartPage';
import { checkoutPage } from '../../pages/CheckoutPage';
import { loginPage } from '../../pages/LoginPage';
import { productsPage } from '../../pages/ProductsPage';

describe('Full purchase journey (E2E)', { tags: ['@e2e', '@smoke', '@critical'] }, () => {
  it('login -> search -> add -> cart -> checkout -> confirmation -> order exists in API', () => {
    loginPage.visit().loginAs('qa@example.com', 'Password123!');
    cy.location('pathname').should('eq', '/products');

    productsPage.search('keyboard');
    productsPage.addToCart('Mechanical Keyboard');
    cy.dataCy('cart-link').click();
    cartPage.increase('Mechanical Keyboard');
    cartPage.total.should('have.text', 'Total: $179.98');
    cartPage.checkout();

    checkoutPage.fill({ name: 'Sagar Khalasi', address: '12 MG Road, Ahmedabad' }).placeOrder();
    cy.dataCy('order-id')
      .invoke('text')
      .then((text) => {
        const orderId = /ORD-\d+/.exec(text)?.[0];
        expect(orderId, 'order id on screen').to.be.a('string');

        // Check the back-end really saved the order.
        cy.window()
          .its('localStorage')
          .invoke('getItem', 'token')
          .then((raw) => {
            const token = JSON.parse(raw as string);
            cy.request({ url: '/api/orders', headers: { Authorization: `Bearer ${token}` } })
              .its('body')
              .should('have.length', 1)
              .its(0)
              .should((order) => {
                expect(order.id).to.eq(orderId);
                expect(order.total).to.eq(179.98);
                expect(order.customer.name).to.eq('Sagar Khalasi');
              });
          });
      });
  });
});
