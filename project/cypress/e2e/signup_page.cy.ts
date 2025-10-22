/// <reference types="cypress" />

describe('Signup', () => {
  beforeEach(() => {
    cy.visit('/signup')
  })

  it('should display signup form correctly', () => {
    // check form elements
    cy.contains('h2', 'Create account').should('be.visible')
    cy.get('input[placeholder="Email"]').should('be.visible')
    cy.get('input[placeholder="Password"]').should('be.visible')
    cy.get('button[type="submit"]').should('contain', 'Create Account & Send OTP')
    // check password requirements
    cy.contains('Password requirements:').should('be.visible')
    cy.contains('At least 6 characters').should('be.visible')
    cy.contains('At least one uppercase letter').should('be.visible')
    cy.contains('At least one number').should('be.visible')
  })
})