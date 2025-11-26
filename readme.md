Sistema Bancário Banco Solaris

Enunciado do Projeto:

O Banco Solaris é uma instituição financeira fictícia que está desenvolvendo seu primeiro sistema digital para gerenciamento de contas. A equipe de tecnologia foi encarregada de criar uma aplicação de console em JavaScript, que simula as operações básicas de um banco, permitindo tanto o acesso de clientes quanto o acesso de um gerente.

O sistema deverá permitir que os usuários interajam por meio de menus exibidos no console, utilizando o módulo prompt-sync para entrada de dados e o laço do...while para manter a navegação entre as opções.
Acesso do Gerente

O gerente será responsável por gerenciar os cadastros dos clientes e poderá:

    Cadastrar novos clientes, informando nome, CPF e saldo inicial.

    Listar todos os clientes cadastrados.

    Visualizar detalhes de um cliente específico, incluindo nome, CPF, saldo atual e extrato de movimentações.

Obs: O acesso ao menu do gerente deve ser protegido por uma senha (por exemplo: admin123).
Acesso do Cliente

O cliente poderá acessar o sistema informando seu CPF. Após o login, ele terá acesso às seguintes funcionalidades:

    Consultar saldo atual.

    Realizar depósitos, aumentando o saldo da conta.

    Efetuar saques, respeitando o limite do saldo disponível.

    Fazer transferências para outro cliente cadastrado, informando o CPF do destinatário.

    Visualizar o extrato completo de transações, contendo depósitos, saques, transferências e abertura da conta.

Requisitos técnicos

    O sistema deve ser desenvolvido em JavaScript.

    As interações devem ocorrer no console, com entradas capturadas pelo pacote prompt-sync.

    A navegação entre menus deve utilizar o comando do...while.

    Os dados dos clientes podem ser armazenados em arrays e objetos na memória.

    As mensagens devem ser claras e amigáveis, simulando o ambiente de um caixa eletrônico.

Objetivo do projeto

Aplicar os conceitos fundamentais de Lógica de Programação (estruturas de repetição, decisão, vetores e objetos) em um contexto prático e realista, desenvolvendo um sistema bancário funcional e interativo via console.
Desafio extra (opcional)

Implemente a persistência dos dados usando arquivos JSON, permitindo que os cadastros e extratos sejam salvos e carregados automaticamente sempre que o sistema for aberto.
