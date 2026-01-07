class InventoryPage {
  addFirstItemToCart() {
    cy.get('.inventory_item').first().find('button').click()
  }

  openCart() {
    cy.get('.shopping_cart_link').click()
  }
}

export default InventoryPage
