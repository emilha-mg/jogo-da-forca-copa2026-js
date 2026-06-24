// Importa o módulo readline do Node.js
// Permite ler respostas digitadas pelo jogador no terminal
const readline = require("readline");

// Cria interface de entrada e saída no terminal
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Função para exibir o título do jogo
function exibirTitulo() {
    console.log("====================================");
    console.log(" JOGO DA FORCA - COPA DO MUNDO 2026 ");
    console.log("====================================");
    console.log("");
}

// Função principal do programa
function iniciarJogo() {
    exibirTitulo();

    rl.question("Digite seu nome: ", function (nomeJogador) {
        console.log("");
        console.log("====================================");
        console.log(`Bem-vinda(o), ${nomeJogador}!`);
        console.log("O jogo será iniciado em breve.");
        console.log("====================================");
        console.log("");

        rl.close();
    });
}

// Inicia o jogo
iniciarJogo();