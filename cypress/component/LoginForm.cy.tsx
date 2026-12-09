import { LoginForm } from '../../src/components/LoginForm';

describe('LoginForm component', { tags: ['@component', '@regression'] }, () => {
  it('renders empty fields and an enabled button', () => {
    cy.mount(<LoginForm onSubmit={cy.stub()} />);
    cy.get('[data-cy=email]').should('have.value', '');
    cy.get('[data-cy=password]').should('have.value', '');
    cy.get('[data-cy=login-submit]').should('be.enabled').and('have.text', 'Sign in');
  });

  it('calls onSubmit with the typed values', () => {
    const onSubmit = cy.stub().as('onSubmit');
    cy.mount(<LoginForm onSubmit={onSubmit} />);
    cy.get('[data-cy=email]').type('qa@example.com');
    cy.get('[data-cy=password]').type('Password123!');
    cy.get('[data-cy=login-submit]').click();
    cy.get('@onSubmit').should('have.been.calledOnceWith', 'qa@example.com', 'Password123!');
  });

  it('shows an email error and does not submit when email is invalid', () => {
    const onSubmit = cy.stub().as('onSubmit');
    cy.mount(<LoginForm onSubmit={onSubmit} />);
    cy.get('[data-cy=email]').type('not-an-email');
    cy.get('[data-cy=password]').type('secret');
    cy.get('[data-cy=login-submit]').click();
    cy.get('[data-cy=email-error]').should('have.text', 'Enter a valid email');
    cy.get('@onSubmit').should('not.have.been.called');
  });

  it('does not submit when the password is empty', () => {
    const onSubmit = cy.stub().as('onSubmit');
    cy.mount(<LoginForm onSubmit={onSubmit} />);
    cy.get('[data-cy=email]').type('qa@example.com');
    cy.get('[data-cy=login-submit]').click();
    cy.get('@onSubmit').should('not.have.been.called');
  });

  it('shows the error message from props', () => {
    cy.mount(<LoginForm onSubmit={cy.stub()} error="Invalid email or password" />);
    cy.get('[data-cy=login-error]').should('contain.text', 'Invalid email or password');
  });

  it('disables the button while loading', () => {
    cy.mount(<LoginForm onSubmit={cy.stub()} loading />);
    cy.get('[data-cy=login-submit]').should('be.disabled').and('have.text', 'Signing in...');
  });
});
