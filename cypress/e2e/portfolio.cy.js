describe('MyPortfolio E2E', () => {
  it('navigates through the main pages', () => {
    cy.visit('/')
    cy.contains('h1', 'Welcome to My Personal Portfolio').should('be.visible')

    cy.contains('a', /^About Me$/).click()
    cy.location('pathname').should('eq', '/about')
    cy.contains('h2', 'About Me').should('be.visible')

    cy.contains('a', /^Projects$/).click()
    cy.location('pathname').should('eq', '/projects')
    cy.contains('h2', 'My Projects').should('be.visible')
    cy.contains('Loading...').should('not.exist')
    cy.get('h3').should('have.length.greaterThan', 0)

    cy.contains('a', /^Education$/).click()
    cy.location('pathname').should('eq', '/education')
    cy.contains('h2', 'Education & Qualifications').should('be.visible')
    cy.contains('Loading...').should('not.exist')
    cy.get('h3').should('have.length.greaterThan', 0)

    cy.contains('a', /^Services$/).click()
    cy.contains('h2', 'Services Offered').should('be.visible')
  })

  it('shows an error for a wrong password', () => {
    cy.visit('/signin')
    cy.get('input[name="email"]').type('admin@myportfolio.com')
    cy.get('input[name="password"]').type('wrong-password', { log: false })
    cy.contains('button', 'Sign In').click()
    cy.contains("Email and password don't match.").should('be.visible')
    cy.location('pathname').should('eq', '/signin')
  })

  it('sends a message from the contact form', () => {
    cy.visit('/contact')
    cy.get('input[name="firstname"]').type('E2E')
    cy.get('input[name="lastname"]').type('Test')
    cy.get('input[name="email"]').type('e2e.test@example.com')
    cy.get('textarea[name="message"]').type('Message sent by the Cypress E2E test.')
    cy.contains('button', 'Send Message').click()
    cy.location('pathname').should('eq', '/')
    cy.contains('Thank you for your message! It has been saved.').should('be.visible')
  })
})
