/// <reference types="cypress" />
import { AuthCommands } from '../support/commands'

describe('Dashboard', () => {
  beforeEach(() => {
    cy.visit('/signup')
    AuthCommands.fillLoginForm('admin@test.com', 'password123')
    AuthCommands.submitForm()

    AuthCommands.getDevOTP().then((otp) => {
      AuthCommands.fillOTP(otp)
      AuthCommands.submitForm()
    })
  })

  it('should display dashboard correctly', () => {
    cy.contains('Welcome, admin@test.com!').should('be.visible')
    cy.contains('Your Account Info:').should('be.visible')
    cy.contains('Email: admin@test.com').should('be.visible')
    cy.contains('Access Level: Read/write user').should('be.visible')
    cy.get('button').contains('Sign Out').should('be.visible')
  })

  it('should handle logout correctly', () => {
    cy.get('button').contains('Sign Out').click()

    cy.url().should('eq', Cypress.config().baseUrl + '/')
    cy.contains('Get started').should('be.visible')
  })
})