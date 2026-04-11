describe('Testes para a agenda de contatos', () => {
  
  beforeEach(() => {
    // Visita o site e garante que a lista carregou antes de prosseguir
    cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
    cy.get('.contato', { timeout: 10000 }).should('exist')
  })

  it('Deve incluir um novo contato na lista', () => {
    cy.get('input[type="text"]').type('Guilherme EBAC')
    cy.get('input[type="email"]').type('guilherme@ebac.com.br')
    cy.get('input[type="tel"]').type('16999999999')
    cy.get('.adicionar').click()

    // Validação
    cy.contains('Guilherme EBAC').should('be.visible')
    cy.screenshot('teste-incluir')
  })

  it('Deve alterar um contato existente', () => {
    // Clica no botão de editar do primeiro contato
    cy.get('.edit').first().click()

    // Altera para um nome específico para o próximo teste de remoção
    cy.get('input[type="text"]').clear().type('Contato Atualizado')
    cy.get('input[type="email"]').clear().type('atualizado@ebac.com.br')
    cy.get('.alterar').click()

    // Validação
    cy.contains('Contato Atualizado').should('be.visible')
    cy.screenshot('teste-editar')
  })

  it('Deve remover o contato atualizado da lista', () => {
    // Teste que Localiza o contato pelo nome, garante que é a linha correta e deleta
    cy.contains('Contato Atualizado')
      .closest('.contato')
      .find('.delete')
      .click()

    // Validação: garante que o nome sumiu.
    cy.contains('Contato Atualizado').should('not.exist')
    
    // Pequena a  espera adicionado antes do print para evitar erro de timeout do sistema de arquivos
    cy.wait(1000)
    cy.screenshot('teste-remover')
  })
})