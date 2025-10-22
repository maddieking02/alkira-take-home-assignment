/// <reference types="cypress" />
import { AuthCommands } from '../support/commands'

describe('Dashboard', () => {
  beforeEach(() => {
    // log in before dashboard view
    cy.visit('/signup')
    // fill in email and password
    AuthCommands.fillSignupForm('admin@test.com', 'Password123')
    AuthCommands.submitForm()
    // fill otp
    cy.contains('Enter OTP Code').should('be.visible')
    AuthCommands.getDevOTP().then((otp) => {
      AuthCommands.fillOTP(otp)
      AuthCommands.submitForm()
    })
    cy.url().should('include', '/dashboard')
  })

  it('should display dashboard correctly', () => {
    // wait for dashboard to load
    cy.contains('Welcome, admin@test.com!', { timeout: 10000 }).should('be.visible')
    // check account info section
    cy.contains('Your Account Info:').should('be.visible')
    cy.contains('Email: admin@test.com').should('be.visible')
    cy.contains('Access Level: Read/write user').should('be.visible')
    // check sign out button
    cy.get('button').contains('Sign Out').should('be.visible')
  })

  it('should handle logout correctly', () => {
    cy.get('button').contains('Sign Out').click()
    cy.url().should('eq', Cypress.config().baseUrl + '/')
    cy.contains('Get started').should('be.visible')
  })
})