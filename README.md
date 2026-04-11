📑 Automação de Testes - Agenda de Contatos (EBAC)
Este projeto contém a automação de testes de ponta a ponta (E2E) para a aplicação de Agenda de Contatos da EBAC. O objetivo é garantir que as principais funcionalidades do sistema estejam operando corretamente.

🚀 Tecnologias Utilizadas
Cypress: Framework de automação de testes para web.

JavaScript: Linguagem de programação utilizada na escrita dos scripts.

Node.js: Ambiente de execução.

Mochawesome: Gerador de relatórios HTML para visualização dos resultados.

🛠️ O que foi desenvolvido

1. Configuração do Ambiente
   Inicialização do projeto com Cypress.

Configuração do cypress.config.js para geração de relatórios automáticos e definição de caminhos para evidências (screenshots).

2. Implementação dos Testes (Specs)
   Foi criado um arquivo de teste (testeagenda.cy.js) que valida o ciclo de vida completo de um contato na agenda:

Inclusão: O teste preenche os campos de nome, e-mail e telefone, clica no botão "Adicionar" e valida se o novo contato aparece na lista de forma visível.

Alteração: O script localiza o primeiro contato da lista, clica no botão de edição, atualiza os dados para um novo nome e confirma a alteração, validando se os dados novos foram persistidos na tela.

Remoção: O teste identifica um contato específico (ou o último da lista), aciona o comando de exclusão e verifica se o registro foi removido do DOM (Document Object Model).

3. Evidências e Relatórios
   Screenshots: O código foi instruído a capturar uma imagem (cy.screenshot) após cada ação bem-sucedida, salvando as evidências nas pastas:

teste-incluir.png

teste-editar.png

teste-remover.png

Relatório HTML: Geração de relatório visual detalhando o tempo de execução e o status (pass/fail) de cada cenário.

📦 Como rodar os testes
Instale as dependências:

Bash
npm install
Abra o Cypress (Modo Visual):

Bash
npx cypress open
Execute os testes via Terminal (Modo Headless):

Bash
npx cypress run
