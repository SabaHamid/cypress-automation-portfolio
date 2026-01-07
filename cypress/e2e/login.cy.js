import LoginPage from '../pages/LoginPage'

describe('Login Functionality', () => {
  const loginPage = new LoginPage()

  beforeEach(() => {
    cy.fixture('users').as('users')
    loginPage.visit()
  })

  it('Should login successfully with valid credentials', function () {
    loginPage.enterUsername(this.users.validUser.username)
    loginPage.enterPassword(this.users.validUser.password)
    loginPage.clickLogin()

    cy.url().should('include', '/inventory.html')
  })

  it('Should show error for invalid credentials', function () {
    loginPage.enterUsername(this.users.invalidUser.username)
    loginPage.enterPassword(this.users.invalidUser.password)
    loginPage.clickLogin()

    cy.get('[data-test="error"]').should('be.visible')
  })
})
