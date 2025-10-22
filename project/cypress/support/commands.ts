export const AuthCommands = {
  fillSignupForm: (email: string, password: string) => {
    cy.get('input[placeholder="Email"]').type(email)
    cy.get('input[placeholder="Password"]').type(password)
  },

  fillLoginForm: (email: string, password: string) => {
    cy.get('input[placeholder="Email"]').type(email)
    cy.get('input[placeholder="Password"]').type(password)
  },

  submitForm: () => {
    cy.get('button[type="submit"]').click()
  },

  fillOTP: (otp: string) => {
    cy.get('input[placeholder="Enter 6-digit OTP"]').type(otp)
  },

  getDevOTP: () => {
    return cy.get('code').invoke('text')
  }
}