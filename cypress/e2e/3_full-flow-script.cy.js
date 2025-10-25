const testDataSelectItem = [   
  { items: 1 },
  { items: 2 },
  { items: 3 },
  { items: 5 },
  { items: 6 }
];

describe('Flow Checkout', () => {

  //Loop using testDataSelectItem
  testDataSelectItem.forEach((data) => {
    it(`Select ${data.items} Item(s)`, () => {
      cy.verifyInventory();

      cy.addItemToCart(data.items);
        
      cy.get('[data-test="shopping-cart-badge"]').should('have.text', data.items);

      //Go to cart
      cy.goToCart(data.items);

      //Go to Checkout
      cy.goToCheckoutFillForm('John', 'Doe', '12345');

      cy.url().should('equal', 'https://www.saucedemo.com/checkout-step-two.html');

      cy.get('button[name="finish"]').click();

      cy.url().should('equal', 'https://www.saucedemo.com/checkout-complete.html');

      cy.get('button[name="back-to-products"]').click();
    })
  });
  
})