class CheckoutPage {
  visit() {
    cy.visit('/checkout');
    return this;
  }
  fill(customer: { name: string; address: string }) {
    cy.dataCy('name').clear().type(customer.name);
    cy.dataCy('address').clear().type(customer.address);
    return this;
  }
  placeOrder() {
    cy.dataCy('place-order').click();
    return this;
  }
}

export const checkoutPage = new CheckoutPage();
