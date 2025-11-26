const readline = require("readline-sync");

// Guarda cadastro dos clientes
let cliente = [];


function logo() {
    console.clear();
    console.log("---------------------------");
    console.log("       BANCO SOLARIS       ");
    console.log("---------------------------");
    console.log("")
}

function voltarMenuGerente() {
    console.log("");
    readline.question('Para retornar ao Menu do Gerente, digite "0": ');
    console.clear();
}

function voltarMenuCliente() {
    console.log("");
    readline.question('Para retornar ao Menu do Cliente, digite "0": ');
    console.clear();
}



//  1 - Menu Principal (Gerente ou Cliente)
let perfil;

do {
    logo();
    console.log("1 - Gerente");
    console.log("2 - Cliente");
    console.log("3 - Sair");
    perfil = readline.question("Escolha o perfil de acesso:  ");


    //  2 - Acesso Gerente
    switch (perfil) {

        //      2.1 - Validação senha do gerente
        case "1": {

            let senhaGerente;

            do {
                senhaGerente = readline.question("Gerente, digite sua senha de acesso: ");

                if (senhaGerente === "admin123") {
                    console.log(`Acesso concedido! 
                        Bem-vindo, Gerente!`);
                    readline.question("Pressione enter!")
                    console.clear();

                    //      2.2 - Menu do Gerente
                    let opcaoMenuGerente;

                    do {
                        console.log("---------------------------");
                        console.log("       MENU GERENTE")
                        console.log("---------------------------");
                        console.log("1 - Cadastrar cliente");
                        console.log("2 - Listar Cliente");
                        console.log("3 - Pesquisar Cliente");
                        console.log("0 - Voltar");

                        opcaoMenuGerente = readline.question("Escolha uma opção: ");

                        //      2.2.1 - Cadastrar cliente (Nome, CPF, Saldo Inicial)
                        switch (opcaoMenuGerente) {

                            case "1": {
                                // Menu do cadastro
                                console.clear();

                                console.log("<<< Cadastro de Cliente >>>");
                                console.log("");
                                console.log("Informe os seguintes dados:");
                                let nome = readline.question("Nome: ");
                                let cpf = readline.question("CPF (somente números): ");

                                // verificar se cliente já existe
                                let existe = cliente.find(c => c.cpf === cpf);

                                if (existe) {
                                    console.log("Clente já existente!");
                                    readline.question("Pressione ENTER para voltar.");
                                    console.clear();
                                    break;
                                }

                                let saldoInicial = parseFloat(readline.question("Qual será o saldo inicial: "));

                                // Inclusão do cliente
                                cliente.push({
                                    nome: nome,
                                    cpf: cpf,
                                    saldo: saldoInicial,
                                    extrato: [`Saldo inicial R$ ${saldoInicial.toFixed(2)}`],
                                });

                                console.clear();
                                console.log("Cliente " + nome + ", cadastrado!");
                                voltarMenuGerente();
                                break;
                            }



                            //      2.2.2 - Listar clientes cadastrados
                            case "2": {
                                console.clear();
                                console.log("<<< Lista de Clientes >>>");
                                console.log("");

                                if (cliente.length === 0) {
                                    console.log("Nenhum cliente cadastrado.");
                                } else {
                                    for (let i = 0; i < cliente.length; i++) {
                                        console.log(`${i + 1} - Nome: ${cliente[i].nome} - CPF: ${cliente[i].cpf}`);
                                    }
                                }

                                voltarMenuGerente();
                                break;
                            }


                            //      2.2.3 - Pesquisar cliente por CPF (Listar Nome, CPF, Saldo Inicial, Extrato)
                            case "3": {
                                console.clear();
                                console.log("<<< Pesquisa de Cliente >>>");
                                console.log("");

                                let pesquisaCliente = readline.question("Informe o CPF: ");

                                let resultado = cliente.find(j => j.cpf === pesquisaCliente);

                                if (!resultado) {
                                    console.log("Cliente não encontrado!");
                                    voltarMenuGerente();
                                    break;
                                }

                                console.log(`Nome: ${resultado.nome}`);
                                console.log(`CPF: ${resultado.cpf}`);
                                console.log(`Saldo: R$ ${resultado.saldo.toFixed(2)}`);
                                console.log(`Extrato: `);

                                for (let item of resultado.extrato) {
                                    console.log("- " + item);
                                }

                                voltarMenuGerente();
                                break;
                            }

                        }

                        console.clear();

                    } while (opcaoMenuGerente !== "0");

                } else {
                    console.log("Senha incorreta! Acesso negado.");
                    readline.question('Digite "0" para voltar: ')
                    break;

                }
            } while (senhaGerente !== "admin123");

            break;
        }



        // 3 - Menu Cliente
        //  3.1 - Valida CPF do cliente
        case "2": {
            let cpfCliente = readline.question("Cliente, digite seu CPF: ");

            let pesquisaCliente = cliente.find(j => j.cpf === cpfCliente);


            if (pesquisaCliente) {
                console.log(`Acesso concedido! 
                    Bem-vindo, " + pesquisaCliente.nome`);
                readline.question("Pressione enter!")
                console.clear();


                let opcaoMenuCliente;

                do {
                    console.clear();
                    console.log("---------------------------");
                    console.log("       MENU CLIENTE")
                    console.log("---------------------------");
                    console.log("1 - Saldo");
                    console.log("2 - Depósito");
                    console.log("3 - Saque");
                    console.log("4 - Transferência");
                    console.log("5 - Extrato");
                    console.log("0 - Voltar");

                    opcaoMenuCliente = readline.question("Escolha uma opção: ");

                    switch (opcaoMenuCliente) {
                        //      3.1.1 - Consultar saldo
                        case "1": {

                            console.clear();
                            console.log("<<< Consulta De Saldo >>>");
                            console.log("");

                            console.log(`Seu saldo atual é: R$ ${pesquisaCliente.saldo.toFixed(2)}`);

                            voltarMenuCliente();
                            break;
                        }


                        //      3.1.2 - Fazer Depósito
                        case "2": {

                            console.clear();
                            console.log("<<< Fazer Depósito >>>");
                            console.log("");

                            let valor = parseFloat(readline.question("Informe o valor do depósito: "));

                            if (valor > 0) {
                                pesquisaCliente.saldo += valor;
                                pesquisaCliente.extrato.push(`Depósito de R$ ${valor.toFixed(2)}`);
                                console.log("Depósito realizado!");
                            } else {
                                console.log("Valor inválido!");
                            }

                            voltarMenuCliente();
                            break;
                        }


                        //      3.1.3 - Efetuar saque (respeitando o saldo disponível)
                        case "3": {

                            console.clear();
                            console.log("<<< Efetuar Saque >>>");
                            console.log("");

                            let valor = parseFloat(readline.question("Informe o valor do saque: "));

                            if (valor <= 0) {
                                console.log("Valor inválido!");
                            } else if (valor > pesquisaCliente.saldo) {
                                console.log("Saldo insuficiente!");
                            } else {
                                pesquisaCliente.saldo -= valor;
                                pesquisaCliente.extrato.push(`Saque de R$ ${valor.toFixed(2)}`);
                                console.log("Saque realizado com sucesso!");
                            }

                            voltarMenuCliente();
                            break;
                        }


                        //      3.1.4 - Fazer transferência para outros cliente cadastrado pelo CPF (respeitando o saldo disponível)
                        case "4": {

                            console.clear();
                            console.log("<<< Fazer Transferência >>>");
                            console.log("");

                            let cpfDestino = readline.question("CPF do destinatário: ");
                            let clienteDestino = cliente.find(c => c.cpf === cpfDestino);

                            if (!clienteDestino) {
                                console.log("Cliente não encontrado!");
                            } else {
                                let valor = parseFloat(readline.question("Valor da transferência: "));

                                if (valor <= 0) {
                                    console.log("Valor inválido!");
                                } else if (valor > pesquisaCliente.saldo) {
                                    console.log("Saldo insuficiente!");
                                } else {
                                    pesquisaCliente.saldo -= valor;
                                    clienteDestino.saldo += valor;

                                    pesquisaCliente.extrato.push(`Transferência enviada de R$ ${valor.toFixed(2)} para CPF ${cpfDestino}`);
                                    clienteDestino.extrato.push(`Transferência recebida de R$ ${valor.toFixed(2)} de CPF ${pesquisaCliente.cpf}`);

                                    console.log("Transferência realizada com sucesso!");
                                }
                            }

                            voltarMenuCliente();
                            break;
                        }



                        //      3.1.5 - Ver extrato (listar abertura de conta, depósitos, saques, transferências)
                        case "5": {

                            console.clear();
                            console.log("<<< Consulta De Extrato >>>");
                            console.log("");

                            for (let item of pesquisaCliente.extrato) {
                                console.log("- " + item);
                            }

                            console.log("");
                            console.log(`Saldo atual: R$ ${pesquisaCliente.saldo.toFixed(2)}`);

                            voltarMenuCliente();
                            break;
                        }
                    }

                    console.clear();

                } while (opcaoMenuCliente !== "0");


            } else {
                console.log("Acesso negado! Cliente não cadastrado.");
                readline.question('Digite "0" para voltar: ');
                break;
            }

            break;
        }
    }

} while (perfil !== "3");

logo();
console.log("Finalizado!")






