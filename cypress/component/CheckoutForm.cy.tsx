import { CheckoutForm } from '../../src/components/CheckoutForm';

describe('CheckoutForm component', { tags: ['@component', '@regression'] }, () => {
  it('shows both validation errors when submitted empty', () => {
    const onSubmit = cy.stub().as('onSubmit');
    cy.mount(<CheckoutForm onSubmit={onSubmit} />);
    cy.get('[data-cy=place-order]').click();
    cy.get('[data-cy=name-error]').should('have.text', 'Name is required');
    cy.get('[data-cy=address-error]').should('contain.text', 'at least 5');
    cy.get('@onSubmit').should('not.have.been.called');
  });

  it('submits trimmed values when the form is valid', () => {
    const onSubmit = cy.stub().as('onSubmit');
    cy.mount(<CheckoutForm onSubmit={onSubmit} />);
    cy.get('[data-cy=name]').type('  Sagar Khalasi ');
    cy.get('[data-cy=address]').type('12 MG Road, Ahmedabad');
    cy.get('[data-cy=place-order]').click();
    cy.get('@onSubmit').should('have.been.calledOnceWith', {
      name: 'Sagar Khalasi',
      address: '12 MG Road, Ahmedabad',
    });
  });

  it('clears errors after the user fixes the form', () => {
    cy.mount(<CheckoutForm onSubmit={cy.stub()} />);
    cy.get('[data-cy=place-order]').click();
    cy.get('[data-cy=name-error]').should('exist');
    cy.get('[data-cy=name]').type('Sagar');
    cy.get('[data-cy=address]').type('Some street 1');
    cy.get('[data-cy=place-order]').click();
    cy.get('[data-cy=name-error]').should('not.exist');
    cy.get('[data-cy=address-error]').should('not.exist');
  });

  it('shows the server error and the busy state', () => {
    cy.mount(<CheckoutForm onSubmit={cy.stub()} error="USB-C Hub is out of stock" submitting />);
    cy.get('[data-cy=order-error]').should('contain.text', 'out of stock');
    cy.get('[data-cy=place-order]').should('be.disabled').and('have.text', 'Placing order...');
  });
});
