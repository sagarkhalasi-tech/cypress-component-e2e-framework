import { CartItem } from '../../src/components/CartItem';
import { mouse } from '../support/fixtures';

describe('CartItem component', { tags: ['@component', '@regression'] }, () => {
  const mountLine = (quantity: number) => {
    const onQuantityChange = cy.stub().as('onQuantityChange');
    const onRemove = cy.stub().as('onRemove');
    cy.mount(
      <ul>
        <CartItem line={{ product: mouse, quantity }} onQuantityChange={onQuantityChange} onRemove={onRemove} />
      </ul>,
    );
  };

  it('shows the quantity and the line total', () => {
    mountLine(3);
    cy.get('[data-cy=quantity]').should('have.text', '3');
    cy.get('[data-cy=line-total]').should('have.text', '$76.50');
  });

  it('asks for quantity + 1 when increase is clicked', () => {
    mountLine(2);
    cy.get('[data-cy=increase]').click();
    cy.get('@onQuantityChange').should('have.been.calledOnceWith', mouse.id, 3);
  });

  it('asks for quantity - 1 when decrease is clicked', () => {
    mountLine(2);
    cy.get('[data-cy=decrease]').click();
    cy.get('@onQuantityChange').should('have.been.calledOnceWith', mouse.id, 1);
  });

  it('calls onRemove with the product id', () => {
    mountLine(1);
    cy.get('[data-cy=remove]').click();
    cy.get('@onRemove').should('have.been.calledOnceWith', mouse.id);
  });

  it('disables increase when quantity reaches stock', () => {
    mountLine(mouse.stock);
    cy.get('[data-cy=increase]').should('be.disabled');
  });
});
