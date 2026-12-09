import { Header } from '../../src/components/Header';

const user = { email: 'qa@example.com', name: 'Sagar QA' };

describe('Header component', { tags: ['@component', '@regression'] }, () => {
  it('shows a login link and cart count for a guest', () => {
    cy.mountWithProviders(<Header user={null} cartCount={2} onLogout={cy.stub()} />);
    cy.contains('a', 'Log in').should('have.attr', 'href', '/login');
    cy.get('[data-cy=cart-count]').should('have.text', '2');
    cy.get('[data-cy=welcome]').should('not.exist');
  });

  it('greets the user and logs out', () => {
    const onLogout = cy.stub().as('onLogout');
    cy.mountWithProviders(<Header user={user} cartCount={0} onLogout={onLogout} />);
    cy.get('[data-cy=welcome]').should('have.text', 'Hi, Sagar QA');
    cy.get('[data-cy=logout]').click();
    cy.get('@onLogout').should('have.been.calledOnce');
  });

  it('links to the cart page', () => {
    cy.mountWithProviders(<Header user={null} cartCount={0} onLogout={cy.stub()} />);
    cy.get('[data-cy=cart-link]').should('have.attr', 'href', '/cart');
  });
});
