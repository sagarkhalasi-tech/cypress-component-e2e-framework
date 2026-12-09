class ProductsPage {
  visit() {
    cy.visit('/products');
    return this;
  }
  get cards() {
    return cy.dataCy('product-card');
  }
  search(text: string) {
    cy.dataCy('search').clear().type(text);
    return this;
  }
  cardByName(name: string) {
    return cy.contains('[data-cy=product-card]', name);
  }
  addToCart(name: string) {
    this.cardByName(name).find('[data-cy=add-to-cart]').click();
    return this;
  }
}

export const productsPage = new ProductsPage();
