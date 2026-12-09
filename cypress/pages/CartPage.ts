class CartPage {
  visit() {
    cy.visit('/cart');
    return this;
  }
  get items() {
    return cy.dataCy('cart-item');
  }
  itemByName(name: string) {
    return cy.contains('[data-cy=cart-item]', name);
  }
  get total() {
    return cy.dataCy('cart-total');
  }
  increase(name: string) {
    this.itemByName(name).find('[data-cy=increase]').click();
    return this;
  }
  decrease(name: string) {
    this.itemByName(name).find('[data-cy=decrease]').click();
    return this;
  }
  remove(name: string) {
    this.itemByName(name).find('[data-cy=remove]').click();
    return this;
  }
  checkout() {
    cy.dataCy('checkout').click();
    return this;
  }
}

export const cartPage = new CartPage();
