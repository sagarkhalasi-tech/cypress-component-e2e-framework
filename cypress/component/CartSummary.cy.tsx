import { CartSummary } from '../../src/components/CartSummary';

describe('CartSummary component', { tags: ['@component', '@regression'] }, () => {
  it('shows the total and a plural item count', () => {
    cy.mount(<CartSummary total={101.5} count={4} onCheckout={cy.stub()} />);
    cy.get('[data-cy=item-count]').should('have.text', '4 items');
    cy.get('[data-cy=cart-total]').should('have.text', 'Total: $101.50');
  });

  it('uses the singular word for one item', () => {
    cy.mount(<CartSummary total={25.5} count={1} onCheckout={cy.stub()} />);
    cy.get('[data-cy=item-count]').should('have.text', '1 item');
  });

  it('disables checkout when the cart is empty', () => {
    cy.mount(<CartSummary total={0} count={0} onCheckout={cy.stub()} />);
    cy.get('[data-cy=checkout]').should('be.disabled');
  });

  it('calls onCheckout when clicked', () => {
    const onCheckout = cy.stub().as('onCheckout');
    cy.mount(<CartSummary total={25.5} count={1} onCheckout={onCheckout} />);
    cy.get('[data-cy=checkout]').click();
    cy.get('@onCheckout').should('have.been.calledOnce');
  });
});
