import { loginPage } from '../../pages/LoginPage';

describe('Login (E2E)', { tags: ['@e2e', '@smoke', '@regression'] }, () => {
  beforeEach(() => {
    loginPage.visit();
  });

  it('logs in with valid credentials', () => {
    cy.fixture('users').then(({ valid }) => {
      loginPage.loginAs(valid.email, valid.password);
    });
    cy.location('pathname').should('eq', '/products');
    cy.dataCy('welcome').should('contain.text', 'Sagar QA');
  });

  it('shows an error for a wrong password', () => {
    cy.fixture('users').then(({ wrongPassword }) => {
      loginPage.loginAs(wrongPassword.email, wrongPassword.password);
    });
    loginPage.error.should('have.text', 'Invalid email or password');
    cy.location('pathname').should('eq', '/login');
  });

  it('shows an error for an unknown user', () => {
    cy.fixture('users').then(({ unknown }) => {
      loginPage.loginAs(unknown.email, unknown.password);
    });
    loginPage.error.should('be.visible');
  });

  it('validates the email format before calling the API', () => {
    cy.intercept('POST', '/api/login').as('login');
    loginPage.fillEmail('bad-email').fillPassword('x').submit();
    cy.dataCy('email-error').should('be.visible');
    cy.get('@login.all').should('have.length', 0);
  });

  it('handles a server error with a stubbed response', () => {
    cy.intercept('POST', '/api/login', { statusCode: 500, body: { error: 'Server error, try later' } }).as('login');
    loginPage.loginAs('qa@example.com', 'Password123!');
    cy.wait('@login');
    loginPage.error.should('have.text', 'Server error, try later');
  });

  it('logs out and clears the session', () => {
    cy.fixture('users').then(({ valid }) => {
      loginPage.loginAs(valid.email, valid.password);
    });
    cy.dataCy('logout').click();
    cy.location('pathname').should('eq', '/login');
    cy.window().its('localStorage').invoke('getItem', 'token').should('be.null');
  });
});
