const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Banco de palavras do jogo
// Cada categoria possui palavras e dicas associadas
const bancoDePalavras = {
    "Seleções": [
        {
            palavra: "BRASIL",
            dica: "Seleção da América do Sul, integrante do Grupo C."
        },
        {
            palavra: "ARGENTINA",
            dica: "Seleção da América do Sul, integrante do Grupo J."
        },
        {
            palavra: "PORTUGAL",
            dica: "Seleção da Europa, integrante do Grupo K."
        },
        {
            palavra: "FRANCA",
            dica: "Seleção da Europa, integrante do Grupo I."
        },
        {
            palavra: "INGLATERRA",
            dica: "Seleção da Europa, integrante do Grupo L."
        },
        {
            palavra: "ESPANHA",
            dica: "Seleção da Europa, integrante do Grupo H."
        },
        {
            palavra: "MEXICO",
            dica: "Seleção da América do Norte, integrante do Grupo A."
        },
        {
            palavra: "MARROCOS",
            dica: "Seleção da África, integrante do Grupo C."
        }
    ],

    "Jogadores": [
        {
            palavra: "NEYMAR",
            dica: "Defende o Brasil na Copa. É um dos principais nomes da seleção brasileira."
        },
        {
            palavra: "MESSI",
            dica: "Defende a Argentina na Copa e atua profissionalmente pelo Inter Miami."
        },
        {
            palavra: "CRISTIANO RONALDO",
            dica: "Defende Portugal na Copa e atua profissionalmente pelo Al Nassr."
        },
        {
            palavra: "MBAPPE",
            dica: "Defende a França na Copa e atua profissionalmente pelo Real Madrid."
        },
        {
            palavra: "HARRY KANE",
            dica: "Defende a Inglaterra na Copa e atua profissionalmente pelo Bayern de Munique."
        },
        {
            palavra: "PULISIC",
            dica: "Defende os Estados Unidos na Copa e atua profissionalmente pelo Milan."
        }
    ],

    "Técnicos": [
        {
            palavra: "CARLO ANCELOTTI",
            dica: "Técnico da seleção do Brasil."
        },
        {
            palavra: "LIONEL SCALONI",
            dica: "Técnico da seleção da Argentina."
        },
        {
            palavra: "ROBERTO MARTINEZ",
            dica: "Técnico da seleção de Portugal."
        },
        {
            palavra: "DIDIER DESCHAMPS",
            dica: "Técnico da seleção da França."
        },
        {
            palavra: "THOMAS TUCHEL",
            dica: "Técnico da seleção da Inglaterra."
        },
        {
            palavra: "MAURICIO POCHETTINO",
            dica: "Técnico da seleção dos Estados Unidos."
        }
    ],

    "Objetos da Copa": [
        {
            palavra: "BOLA",
            dica: "Objeto usado pelos jogadores durante a partida."
        },
        {
            palavra: "APITO",
            dica: "Objeto usado pelo árbitro para controlar o jogo."
        },
        {
            palavra: "BANDEIRINHA",
            dica: "Objeto usado pela equipe de arbitragem auxiliar."
        },
        {
            palavra: "CARTAO AMARELO",
            dica: "Objeto usado pelo árbitro para advertir um jogador."
        },
        {
            palavra: "CARTAO VERMELHO",
            dica: "Objeto usado pelo árbitro para expulsar um jogador."
        },
        {
            palavra: "CAMISA",
            dica: "Objeto usado pelos jogadores para identificar sua seleção."
        },
        {
            palavra: "CHUTEIRA",
            dica: "Objeto usado pelos jogadores nos pés durante a partida."
        },
        {
            palavra: "REDE",
            dica: "Objeto de apoio localizado atrás da trave do gol."
        }
    ]
};

// Cria uma lista com os nomes das categorias
const categorias = Object.keys(bancoDePalavras);

// Função para emitir bip sonoro no terminal
function emitirBip() {
    console.log("\x07");
}

// Função para exibir o título
function exibirTitulo() {
    console.log("====================================");
    console.log(" JOGO DA FORCA - COPA DO MUNDO 2026 ");
    console.log("====================================");
    console.log("");
}

// Função para fazer perguntas no terminal
function perguntar(texto) {
    return new Promise((resolve) => {
        rl.question(texto, (resposta) => {
            resolve(resposta.trim());
        });
    });
}

// Função para sortear um item de uma lista
function sortearItem(lista) {
    const indiceSorteado = Math.floor(Math.random() * lista.length);
    return lista[indiceSorteado];
}

// Função para exibir o menu de categorias
function exibirMenuCategorias() {
    console.log("");
    console.log("Escolha uma opção:");
    console.log("1 - Escolher categoria");
    console.log("2 - Categoria aleatória");
    console.log("");
}

// Função para o jogador escolher ou sortear categoria
async function escolherCategoria() {
    while (true) {
        exibirMenuCategorias();

        const opcao = await perguntar("Digite a opção desejada: ");

        if (opcao === "1") {
            return await escolherCategoriaManual();
        }

        if (opcao === "2") {
            const categoriaSorteada = sortearItem(categorias);
            console.log("");
            console.log(`Categoria sorteada: ${categoriaSorteada}`);
            return categoriaSorteada;
        }

        emitirBip();
        console.log("Opção inválida. Digite 1 para escolher categoria ou 2 para categoria aleatória.");
    }
}

// Função para escolher uma categoria manualmente
async function escolherCategoriaManual() {
    while (true) {
        console.log("");
        console.log("Categorias disponíveis:");

        for (let i = 0; i < categorias.length; i++) {
            console.log(`${i + 1} - ${categorias[i]}`);
        }

        console.log("");

        const escolha = await perguntar("Digite o número da categoria: ");
        const numeroEscolhido = Number(escolha);

        if (
            Number.isInteger(numeroEscolhido) &&
            numeroEscolhido >= 1 &&
            numeroEscolhido <= categorias.length
        ) {
            const categoriaEscolhida = categorias[numeroEscolhido - 1];
            console.log("");
            console.log(`Categoria escolhida: ${categoriaEscolhida}`);
            return categoriaEscolhida;
        }

        emitirBip();
        console.log("Categoria inválida. Escolha uma das opções exibidas no menu.");
    }
}

// Função para sortear uma palavra dentro da categoria escolhida
function sortearPalavraDaCategoria(categoria) {
    const palavrasDaCategoria = bancoDePalavras[categoria];
    return sortearItem(palavrasDaCategoria);
}

// Função para montar a palavra oculta
// Letras ainda não descobertas aparecem como "_"
// Espaços aparecem automaticamente
function montarPalavraOculta(palavra, letrasTentadas) {
    let palavraOculta = "";

    for (let i = 0; i < palavra.length; i++) {
        const caractere = palavra[i];

        if (caractere === " ") {
            palavraOculta += "   ";
        } else if (letrasTentadas.includes(caractere)) {
            palavraOculta += caractere + " ";
        } else {
            palavraOculta += "_ ";
        }
    }

    return palavraOculta.trim();
}

// Função para exibir o desenho da forca
function desenharForca(erros) {
    const desenhos = [
        `
  ___________
 |  COPA 26  |
 |-----------|
 |
 |
 |
 |
_|_
`,
        `
  ___________
 |  COPA 26  |
 |-----------|
 |     O
 |
 |
 |
_|_
`,
        `
  ___________
 |  COPA 26  |
 |-----------|
 |     O
 |     |
 |
 |
_|_
`,
        `
  ___________
 |  COPA 26  |
 |-----------|
 |     O
 |    /|
 |
 |
_|_
`,
        `
  ___________
 |  COPA 26  |
 |-----------|
 |     O
 |    /|\\
 |
 |
_|_
`,
        `
  ___________
 |  COPA 26  |
 |-----------|
 |     O
 |    /|\\
 |    /
 |
_|_
`,
        `
  ___________
 |  COPA 26  |
 |-----------|
 |     O
 |    /|\\
 |    / \\
 |
_|_
`
    ];

    console.log(desenhos[erros]);
}

// Função principal do programa
async function iniciarJogo() {
    exibirTitulo();

    const nomeJogador = await perguntar("Digite seu nome: ");

    console.log("");
    console.log(`Bem-vinda(o), ${nomeJogador}!`);

    const categoriaSelecionada = await escolherCategoria();
    const palavraSorteada = sortearPalavraDaCategoria(categoriaSelecionada);

    const letrasTentadas = [];
    const erros = 0;
    const tentativasRestantes = 6;

    const palavraOculta = montarPalavraOculta(
        palavraSorteada.palavra,
        letrasTentadas
    );

    console.log("");
    console.log("====================================");
    console.log(" INICIO DA RODADA ");
    console.log("====================================");
    console.log(`Jogador: ${nomeJogador}`);
    console.log(`Categoria: ${categoriaSelecionada}`);
    console.log(`Palavra: ${palavraOculta}`);
    console.log(`Letras tentadas: nenhuma`);
    console.log(`Erros restantes: ${tentativasRestantes}`);
    console.log("Dica: digite ? durante a rodada para pedir uma dica.");
    console.log("");

    desenharForca(erros);

    console.log("");

    rl.close();
}

iniciarJogo();