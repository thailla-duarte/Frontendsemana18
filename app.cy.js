describe('React App Tests', () => {
    beforeEach(() => {
      cy.visit('/')
    })
  
    it('should display the app title', () => {
      cy.contains('React + Cypress Project')
    })
  
    it('should have a counter button', () => {
      cy.get('button').should('contain', 'count is 0')
    })
  
    it('should increment counter when button is clicked', () => {
      cy.get('button').click()
      cy.get('button').should('contain', 'count is 1')
      
      cy.get('button').click()
      cy.get('button').should('contain', 'count is 2')
    })
  
    it('should display project description', () => {
      cy.contains('Projeto React simples com Cypress configurado')
    })
  
    it('should have React logo', () => {
      cy.get('img[alt="React logo"]').should('be.visible')
    })
  })