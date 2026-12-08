describe('MyPortfolio - Cypress AI test', () => {
  it('navigates the portfolio using cy.prompt steps', () => {
    cy.prompt([
      'Visit https://erlin-portfolio.onrender.com/',
      'Verify the "Welcome to My Personal Portfolio" heading is visible',
      'Click the "Projects" link in the navigation bar',
      'Verify the "My Projects" heading is visible',
      'Click the "Sign In" link in the navigation bar',
      'Verify the email field and the password field are visible',
      'Click the "Contact" link in the navigation bar',
      'Verify the "Contact Me" heading is visible',
    ])
    cy.wait(2000)
  })
})
