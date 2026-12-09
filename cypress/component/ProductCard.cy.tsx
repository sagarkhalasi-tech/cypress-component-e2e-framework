import { ProductCard } from '../../src/components/ProductCard';
import { mouse, usbHub } from '../support/fixtures';

describe('ProductCard component', { tags: ['@component', '@regression'] }, () => {
  it('shows name, price and stock', () => {
    cy.mount(<ProductCard product={mouse} onAdd={cy.stub()} />);
    cy.get('[data-cy=product-name]').should('have.text', 'Wireless Mouse');
    cy.get('[data-cy=product-price]').should('have.text', '$25.50');
    cy.contains('40 in stock').should('be.visible');
  });

  it('sends the product to onAdd when clicked', () => {
    const onAdd = cy.spy().as('onAdd');
    cy.mount(<ProductCard product={mouse} onAdd={onAdd} />);
    cy.get('[data-cy=add-to-cart]').click();
    cy.get('@onAdd').should('have.been.calledOnceWith', mouse);
  });

  it('is disabled and shows a badge when sold out', () => {
    const onAdd = cy.stub().as('onAdd');
    cy.mount(<ProductCard product={usbHub} onAdd={onAdd} />);
    cy.get('[data-cy=sold-out]').should('be.visible');
    cy.get('[data-cy=add-to-cart]').should('be.disabled');
    cy.get('@onAdd').should('not.have.been.called');
  });

  it('has an accessible button label', () => {
    cy.mount(<ProductCard product={mouse} onAdd={cy.stub()} />);
    cy.get('[data-cy=add-to-cart]').should('have.attr', 'aria-label', 'Add to cart: Wireless Mouse');
  });
});
