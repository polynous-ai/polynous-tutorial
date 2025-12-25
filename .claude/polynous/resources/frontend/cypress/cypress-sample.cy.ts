describe('Cypress Installation Test', () => {
  it('should visit a page', () => {
    cy.visit('https://example.com');
    cy.contains('Example Domain');
  });
});
