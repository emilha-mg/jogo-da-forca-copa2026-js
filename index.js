const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const MAX_ERROS = 6; // Define o número máximo de erros permitidos na rodada
const PONTUACAO_INICIAL = 100; // Define a pontuação inicial do jogador no começo da rodada
const PENALIDADE_ERRO = 10; // Define quantos pontos serão descontados a cada letra errada
const BONUS_VITORIA = 15; // Define o bônus de pontos quando o jogador vence a rodada
const MAX_DICAS = 1; // Define o número máximo de dicas permitidas por rodada
const PENALIDADE_DICA = 5; // Define quantos pontos serão descontados ao usar uma dic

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

// Emite bip sonoro no terminal
function emitirBip() {
    console.log("\x07");
}

// Exibe o título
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

// Sortea um item de uma lista
function sortearItem(lista) {
    const indiceSorteado = Math.floor(Math.random() * lista.length);
    return lista[indiceSorteado];
}

// Exibe o menu de categorias
function exibirMenuCategorias() {
    console.log("");
    console.log("Escolha uma opção:");
    console.log("1 - Escolher categoria");
    console.log("2 - Categoria aleatória");
    console.log("");
}

// O jogador opta por escolher ou sortear uma categoria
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

// Escolha de categoria manualmente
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

// Sorteia uma palavra dentro da categoria escolhida
function sortearPalavraDaCategoria(categoria) {
    const palavrasDaCategoria = bancoDePalavras[categoria];
    return sortearItem(palavrasDaCategoria);
}

// Monta a palavra oculta 
function montarPalavraOculta(palavra, letrasTestadas) {
    let palavraOculta = "";

    for (let i = 0; i < palavra.length; i++) {
        const caractere = palavra[i];

        if (caractere === " ") {
            palavraOculta += "   ";
        } else if (letrasTestadas.includes(caractere)) {
            palavraOculta += caractere + " ";
        } else {
            palavraOculta += "_ ";
        }
    }
    return palavraOculta.trim();
}

// Normaliza a entrada do jogador (remove acentos, transforma ç em c e converte para maiúsculas)
function normalizarTexto(texto) {
    return texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toUpperCase();
}

// Verifica se a entrada é uma única letra válida
function entradaLetraInvalida(entrada) {
    return /^[A-Z]$/.test(entrada);
}

// Verifica se o jogador descobriu a palavra inteira
function palavraFoiDescoberta(palavra, letrasTestadas) {
    for (let i = 0; i < palavra.length; i++) {
        const caractere = palavra[i];

        if (caractere !== " " && !letrasTestadas.includes(caractere)) {
            return false;
        }
    }
    return true;
}

// Exibe o desenho da forca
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
`    ];
    console.log(desenhos[erros]);
}

// Exibe a tela atual da rodada
function exibirTelaRodada(nomeJogador, categoria, palavra, letrasTestadas, erros, pontuacao, dicasUsadas) {
    const palavraOculta = montarPalavraOculta(palavra, letrasTestadas);
    console.clear();
    console.log("====================================");
    console.log(" JOGO DA FORCA - COPA DO MUNDO 2026 ");
    console.log("====================================");
    console.log("");
    console.log(`Jogador(a): ${nomeJogador} | Categoria: ${categoria}`);
    console.log(`Palavra: ${palavraOculta}`);
    if (letrasTestadas.length === 0) {
        console.log("Letras testadas: nenhuma");
    } else {
        console.log(`Letras testadas: ${letrasTestadas.join(", ")}`);
    }
    console.log(`Erros: ${erros} de ${MAX_ERROS} | Pontuação atual: ${pontuacao}`);
    console.log(`Dicas usadas: ${dicasUsadas} de ${MAX_DICAS} | Digite ? para pedir dica`);
    console.log("");
    desenharForca(erros);
    console.log("");
}

// Controla a rodada do jogo
async function jogarRodada(nomeJogador, categoria, palavraSorteada) {
    const palavra = palavraSorteada.palavra;
    let letrasTestadas = [];
    let erros = 0;
    let pontuacao = PONTUACAO_INICIAL;
    let dicasUsadas = 0;
    while (erros < MAX_ERROS && !palavraFoiDescoberta(palavra, letrasTestadas)) {
        exibirTelaRodada(nomeJogador, categoria, palavra, letrasTestadas, erros, pontuacao, dicasUsadas);
        const entradaOriginal = await perguntar("Digite uma letra ou ? para pedir dica: ");
        const entrada = normalizarTexto(entradaOriginal);
        if (entradaOriginal.trim() === "?") {
            if (dicasUsadas < MAX_DICAS) {
                dicasUsadas++;
                pontuacao -= PENALIDADE_DICA;
                if (pontuacao < 0) {
                    pontuacao = 0;
                }
                console.log("");
                console.log(`Dica ${dicasUsadas}: ${palavraSorteada.dica}`);
                console.log(`Penalidade aplicada: -${PENALIDADE_DICA} pontos.`);
            } else {
                emitirBip();
                console.log("");
                console.log("Você já usou o limite máximo de dicas desta rodada.");
            }
            await perguntar("Pressione ENTER para continuar...");
            continue;
        }
        if (!entradaLetraInvalida(entrada)) {
            emitirBip();
            console.log("Entrada inválida. Digite apenas uma letra, sem números, caracteres especiais ou palavras inteiras.");
            await perguntar("Pressione ENTER para continuar...");
            continue;
        }
        if (letrasTestadas.includes(entrada)) {
            emitirBip();
            console.log(`A letra "${entrada}" já foi tentada. Escolha outra letra.`);
            await perguntar("Pressione ENTER para continuar...");
            continue;
        }
        letrasTestadas.push(entrada);
        if (palavra.includes(entrada)) {
            console.log(`Boa! A letra "${entrada}" existe na palavra.`);
        } else {
            erros++;
            pontuacao -= PENALIDADE_ERRO;
            if (pontuacao < 0) {
                pontuacao = 0;
            }
            emitirBip();
            console.log(`A letra "${entrada}" não existe na palavra.`);
        }
        await perguntar("Pressione ENTER para continuar...");
    }
    const venceu = palavraFoiDescoberta(palavra, letrasTestadas);
    if (venceu) {
        pontuacao += BONUS_VITORIA;
    } else {
        pontuacao = 0;
    }
    exibirTelaRodada(nomeJogador, categoria, palavra, letrasTestadas, erros, pontuacao, dicasUsadas); console.log("====================================");
    console.log(" RESULTADO DA RODADA ");
    console.log("====================================");
    console.log(`Jogador(a): ${nomeJogador}`);
    console.log(`Resultado: ${venceu ? "Venceu" : "Perdeu"}`);
    console.log(`Palavra correta: ${palavra}`);
    console.log(`Pontuação obtida: ${pontuacao}`);
    console.log("");
    return pontuacao;
}

// Opção para jogar novamente
async function perguntarSeDesejaJogarNovamente() {
    while (true) {
        const respostaOriginal = await perguntar("Deseja jogar novamente? (S/N): ");
        const resposta = normalizarTexto(respostaOriginal);
        if (resposta === "S") {
            return true;
        }
        if (resposta === "N") {
            return false;
        }
        emitirBip();
        console.log("Resposta inválida. Digite S para sim ou N para não.");
    }
}

// Função principal do programa
async function iniciarJogo() {
    exibirTitulo();
    const nomeJogador = await perguntar("Digite seu nome: ");
    console.log("");
    console.log(`Bem-vinda(o), ${nomeJogador}!`);
    let pontuacaoAcumulada = 0;
    let desejaContinuar = true;
    while (desejaContinuar) {
        const categoriaSelecionada = await escolherCategoria();
        const palavraSorteada = sortearPalavraDaCategoria(categoriaSelecionada);
        const pontuacaoRodada = await jogarRodada(
            nomeJogador,
            categoriaSelecionada,
            palavraSorteada
        );
        pontuacaoAcumulada += pontuacaoRodada;
        console.log(`Pontuação da rodada: ${pontuacaoRodada}`);
        console.log(`Pontuação acumulada: ${pontuacaoAcumulada}`);
        console.log("");
        desejaContinuar = await perguntarSeDesejaJogarNovamente();
    }
    console.log("");
    console.log("====================================");
    console.log(" FIM DO JOGO ");
    console.log("====================================");
    console.log(`Jogador(a): ${nomeJogador}`);
    console.log(`Pontuação final acumulada: ${pontuacaoAcumulada}`);
    console.log("Obrigado por jogar!");
    console.log("");
    rl.close();
}

iniciarJogo();