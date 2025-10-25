// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
Cypress.Commands.add('loginUser', (email, password) => { 
    cy.visit('https://www.saucedemo.com/')
    cy.get('[data-test="username"]').type(email);
    cy.get('[data-test="password"]').type(password);
    cy.get('[data-test="login-button"]').click();
 })

 Cypress.Commands.add('verifyInventory', () => { 
    cy.loginUser('standard_user', 'secret_sauce');
    cy.url().should('equal', 'https://www.saucedemo.com/inventory.html');
    //verify inventory list exists
    cy.get('.inventory_list').should('exist');
  })

Cypress.Commands.add('addItemToCart', (itemCount) => { 
    for (let i = 0; i < itemCount; i++) {
        cy.get('.btn.btn_primary.btn_small.btn_inventory').eq(0).click();
    }
})

Cypress.Commands.add('removeItemFromCart', (itemCount) => { 
    for (let i = 0; i < itemCount; i++) {
        cy.get('.btn.btn_secondary.btn_small.btn_inventory').eq(-1).click();
    }
})

//Go to Cart
Cypress.Commands.add('goToCart', (item) => { 
    cy.get('a[class="shopping_cart_link"]').click();

    cy.url().should('equal', 'https://www.saucedemo.com/cart.html');

    cy.get('[data-test="inventory-item"]').should('have.length', item);
 })

Cypress.Commands.add('goToCheckoutFillForm', (firstName, lastName, postalCode) => { 
    cy.get('button[name="checkout"]').click();

    cy.url().should('equal', 'https://www.saucedemo.com/checkout-step-one.html');
    cy.get('input[name="firstName"]').type(firstName);
    cy.get('input[name="lastName"]').type(lastName);
    cy.get('input[name="postalCode"]').type(postalCode);
    cy.get('input[name="continue"]').click();

 })