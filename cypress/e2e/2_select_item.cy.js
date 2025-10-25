const testDataSelectItem = [   
  { items: 1 },
  { items: 2 },
  { items: 3 },
  { items: 5 },
  { items: 6 }
];

const testDataRemoveItem = [
  { items: 4, remove: 2 },
  { items: 5, remove: 1 },
  { items: 4, remove: 3 },
  { items: 6, remove: 4 },
  { items: 3, remove: 2 }
]


describe('Select Item', () => {

  //Loop using testDataSelectItem
  testDataSelectItem.forEach((data) => {
    it(`Select ${data.items} Item(s)`, () => {
      cy.verifyInventory();

      cy.addItemToCart(data.items);
      
      cy.get('[data-test="shopping-cart-badge"]').should('have.text', data.items);
    })
  });


  //Loop using testDataRemoveItem
  testDataRemoveItem.forEach((data) => {
    it(`Select ${data.items} Item(s) and Remove ${data.remove} Item(s)`, () => {
      cy.verifyInventory();

      cy.addItemToCart(data.items);

      cy.removeItemFromCart(data.remove);

      cy.get('[data-test="shopping-cart-badge"]').should('have.text', data.items - data.remove);
    })
  });

})