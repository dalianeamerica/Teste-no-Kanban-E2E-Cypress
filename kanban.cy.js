describe('Teste E2E - Kanban', () => {
  beforeEach(() => {
    cy.visit('https://kanban-dusky-five.vercel.app')
  })

  it('Deve acessar a página Kanban e verificar o título', () => {
    cy.contains('Quadro Kanban').should('be.visible')
  })

  it('Deve adicionar uma nova lista', () => {
    cy.contains('Adicionar outra lista').parent().click().within(() => {
        cy.get('input').type('DaliDali')
        cy.contains('Adicionar Lista').click()
    })
    cy.contains('DaliDali').should('exist')

  })
})