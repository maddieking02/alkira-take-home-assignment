/// <reference types="cypress" />

describe('Home', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('should display the home page correctly', () => {
    cy.title().should('include', 'Alkira Take Home Exercise')
    cy.get('.hero').should('be.visible')
    cy.get('.card').should('be.visible')
    cy.contains('h2', 'Get started').should('be.visible')
    cy.contains('Create an account to preview the OTP flow.').should('be.visible')
  })

  it('should have working navigation buttons', () => {
    cy.get('a[href="/signup"]')
      .should('be.visible')
      .should('contain', 'Create Account')
      .should('have.class', 'btn')
      .should('have.class', 'btn-primary')
  })

  it('should navigate to signup page when clicking Create Account', () => {
    cy.get('a[href="/signup"]').click()
    cy.url().should('include', '/signup')
    cy.contains('h2', 'Create account').should('be.visible')
  })

  it('should have a header with logo', () => {
    cy.get('header').should('be.visible')
    cy.get('header img[alt="Alkira Logo"]').should('be.visible')
    cy.get('header a[href="/"]').should('be.visible')
  })
})