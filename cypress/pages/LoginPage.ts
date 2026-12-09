class LoginPage {
  visit() {
    cy.visit('/login');
    return this;
  }
  fillEmail(email: string) {
    cy.dataCy('email').clear().type(email);
    return this;
  }
  fillPassword(password: string) {
    cy.dataCy('password').clear().type(password);
    return this;
  }
  submit() {
    cy.dataCy('login-submit').click();
    return this;
  }
  loginAs(email: string, password: string) {
    this.fillEmail(email).fillPassword(password).submit();
    return this;
  }
  get error() {
    return cy.dataCy('login-error');
  }
}

export const loginPage = new LoginPage();
