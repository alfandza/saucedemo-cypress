describe('Select Item', () => {
  it('Select 1 Item', () => {
    cy.verifyInventory();

    cy.addItemToCart(1);
  })

  it('Select 3 Item', () => {
    cy.verifyInventory();

    cy.addItemToCart(3);
  })

  it('Select 4 Item and Remove 2 Item', () => {
    cy.verifyInventory();

    cy.addItemToCart(4);

    cy.removeItemFromCart(2);
  })
})