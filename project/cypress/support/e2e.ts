import './commands'

beforeEach(() => {
  cy.clearCookies()
})

before(() => {
  if (!Cypress.config('baseUrl')) {
    Cypress.config('baseUrl', 'http://localhost:3000')
  }
})

Cypress.on('uncaught:exception', (err) => {
  console.warn('Ignoring uncaught exception:', err.message)
  return false
})