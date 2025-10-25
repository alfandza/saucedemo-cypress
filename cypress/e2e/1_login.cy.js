describe('Login Saucedemo', () => {
  it('Correct Login', () => {
    cy.loginUser('standard_user', 'secret_sauce');
    cy.url().should('equal', 'https://www.saucedemo.com/inventory.html');
    
  })
  it('Incorrect Login', () => {
    cy.loginUser('standard_user', 'wrong_password');
    cy.get('[data-test="error"]').should('have.text', 'Epic sadface: Username and password do not match any user in this service');
    cy.url().should('not.equal', 'https://www.saucedemo.com/inventory.html');
  })
  it('Locked Out User Login', () => {
    cy.loginUser('locked_out_user', 'secret_sauce');
    cy.get('[data-test="error"]').should('have.text', 'Epic sadface: Sorry, this user has been locked out.');
    cy.url().should('not.equal', 'https://www.saucedemo.com/inventory.html');
  })
})