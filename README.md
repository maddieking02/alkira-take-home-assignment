# Alkira Take Home Exercise

A single-page application built with **Next.js**, **React**, and **TypeScript**, using **NextAuth** to implement a simple login process with Multi-Factor Authentication (MFA) and demonstrate basic access control. The goal is to evaluate technical skills, design decisions, and problem-solving approach.

## Key Features

- **OTP-Based Authentication** – Secure login flow using One-Time Password (OTP) verification
- **Role-Based Access Control** – Different user roles (readonly/readwrite) with appropriate access levels
- **Session Management** – JWT-based sessions with NextAuth integration and automatic expiration
- **Development Tools** – Comprehensive Cypress test suite for E2E testing

## Project Setup

```bash
# 1. Ensure Node.js 18.18 or later is installed
node -v

# 2. Navigate into the project directory
cd project

# 3. Install dependencies
npm install

# 4. Build and start the development server
npm run build && npm start

# 5. Open your browser and visit
http://localhost:3000
```

## Running Cypress Tests

```bash
# Make sure your Next.js app is running before executing tests

# 1. In a new terminal, navigate to project directory and run Cypress tests in headless mode (recommended)
cd project
npm run cypress:run

# 2. Or open Cypress interactive test runner
npm run cypress:open

# 3. Tests will run against http://localhost:3000
```