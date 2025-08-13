describe('Teste E2E - Kanban', () => {
    // beforeEach - comando executado antes de todos os testes
  beforeEach(() => {
    cy.visit('https://kanban-dusky-five.vercel.app')

  })

  it('Deve acessar a página Kanban e verificar o título', () => {
    cy.contains('Quadro Kanban').should('be.visible')

  })

  it('Deve adicionar uma nova tarefa', () => {
    cy.contains('Adicionar Tarefa').parent().click().within(() => {
        cy.get('input').type('DaliDali')
        cy.contains('Enviar').click()
    })
    cy.contains('DaliDali').should('exist')
  })
})