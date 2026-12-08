describe('MyPortfolio - Cypress AI test', () => {
  it('navigates the portfolio using cy.prompt steps', () => {
    // cy.prompt([

    //   'Visit https://erlin-portfolio.onrender.com/',

    //   'Verify the "Welcome to My Personal Portfolio" heading is visible',

    //   'Click the "Projects" link in the navigation bar',

    //   'Verify the "My Projects" heading is visible',

    //   'Click the "Sign In" link in the navigation bar',

    //   'Verify the email field and the password field are visible',

    //   'Click the "Contact" link in the navigation bar',

    //   'Verify the "Contact Me" heading is visible',

    // ])
    // Prompt step 1: Visit https://erlin-portfolio.onrender.com/
    cy.visit("https://erlin-portfolio.onrender.com/");

    // Prompt step 2: Verify the "Welcome to My Personal Portfolio" heading is visible
    cy.contains(/^\s*Welcome to My Personal Portfolio\s*$/).should("be.visible")

    // Prompt step 3: Click the "Projects" link in the navigation bar
    cy.get("#root nav").contains(/^\s*Projects\s*$/).click()

    // Prompt step 4: Verify the "My Projects" heading is visible
    cy.contains(/^\s*My Projects\s*$/).should("be.visible")

    // Prompt step 5: Click the "Sign In" link in the navigation bar
    cy.get("#root nav").contains(/^\s*Sign In\s*$/).click()

    // Prompt step 6: Verify the email field and the password field are visible
    cy.get("#root [name=\"email\"]").should("be.visible")
    cy.get("#root [name=\"password\"]").should("be.visible")

    // Prompt step 7: Click the "Contact" link in the navigation bar
    cy.get("#root nav").contains(/^\s*Contact\s*$/).click()

    // Prompt step 8: Verify the "Contact Me" heading is visible
    cy.contains(/^\s*Contact Me\s*$/).should("be.visible")
  })
})