import { ProductList } from '../../src/components/ProductList';
import { monitor, mouse, usbHub } from '../support/fixtures';

describe('ProductList component', { tags: ['@component', '@regression'] }, () => {
  it('renders one card per product', () => {
    cy.mount(<ProductList products={[mouse, usbHub, monitor]} onAdd={cy.stub()} />);
    cy.get('[data-cy=product-card]').should('have.length', 3);
  });

  it('shows the loading state', () => {
    cy.mount(<ProductList products={[]} loading onAdd={cy.stub()} />);
    cy.get('[data-cy=loading]').should('be.visible');
    cy.get('[data-cy=product-card]').should('not.exist');
  });

  it('shows the error state', () => {
    cy.mount(<ProductList products={[]} error="Server is down" onAdd={cy.stub()} />);
    cy.get('[data-cy=products-error]').should('have.text', 'Server is down');
  });

  it('shows an empty message when there are no products', () => {
    cy.mount(<ProductList products={[]} onAdd={cy.stub()} />);
    cy.get('[data-cy=empty]').should('have.text', 'No products found');
  });

  it('adds the right product when a card button is clicked', () => {
    const onAdd = cy.stub().as('onAdd');
    cy.mount(<ProductList products={[mouse, monitor]} onAdd={onAdd} />);
    cy.get('[data-cy=product-card]').eq(1).find('[data-cy=add-to-cart]').click();
    cy.get('@onAdd').should('have.been.calledOnceWith', monitor);
  });
});
