# Jogo da Forca - Copa do Mundo 2026

Projeto desenvolvido em JavaScript e executado no terminal com Node.js.

## Autora

Emilha de Souza

## Descrição do projeto

Este projeto consiste em um Jogo da Forca com temática da Copa do Mundo 2026. O jogador informa seu nome, escolhe uma categoria ou permite que o jogo sorteie uma categoria aleatória, e tenta descobrir a palavra secreta digitando uma letra por vez.

O jogo foi desenvolvido para execução pelo terminal, utilizando Node.js, sem uso de bibliotecas externas.

## Categorias do jogo

O banco de palavras está organizado nas seguintes categorias:

* Seleções
* Jogadores
* Técnicos
* Objetos da Copa

Cada palavra possui uma dica associada, que pode ser solicitada durante a rodada.

## Regras do jogo

* O jogador deve informar seu nome no início do jogo.
* O jogador pode escolher uma categoria ou permitir que o jogo sorteie uma categoria aleatória.
* O jogador deve digitar apenas uma letra por vez.
* Números, caracteres especiais e palavras inteiras não são aceitos.
* Letras repetidas não descontam pontuação novamente.
* O jogador pode errar no máximo 6 vezes.
* O jogador vence quando descobre todas as letras da palavra antes de atingir o limite de erros.
* O jogador perde quando atinge 6 erros.
* Ao final da rodada, o jogador tem a opção para jogar novamente.

## Sistema de pontuação

A pontuação da rodada segue as seguintes regras:

* Pontuação inicial: 100 pontos
* Cada letra errada: -10 pontos
* Uso de dica: -5 pontos
* Vitória: +15 pontos de bônus
* Derrota: 0 pontos na rodada

A pontuação obtida em cada rodada é somada a uma pontuação acumulada durante a sessão do jogo.

## Sistema de dicas

O jogador pode solicitar uma dica digitando:

```text
?
```

Cada palavra possui uma dica associada. Por isso, é permitida apenas uma dica por rodada.

Ao usar a dica, o jogador perde 5 pontos.

## Desenho ASCII

O jogo possui um desenho ASCII temático, com referência à Copa do Mundo 2026. O desenho evolui conforme o número de erros cometidos pelo jogador.

## Como jogar

1. Execute o jogo no terminal.
2. Digite seu nome.
3. Escolha uma categoria ou selecione a opção de categoria aleatória.
4. Digite uma letra por vez para tentar descobrir a palavra.
5. Digite `?` se quiser solicitar uma dica.
6. Continue jogando até vencer ou atingir o limite de erros.
7. Ao final, escolha se deseja jogar novamente.

## Como executar o projeto

### Pré-requisitos

É necessário ter o Node.js instalado no computador.

### Passo a passo

Clone ou baixe este repositório. Depois, no terminal, acesse a pasta do projeto:

```bash
cd jogo-da-forca-copa2026-js
```

Execute o jogo com o comando:

```bash
npm start
```

## Estrutura do projeto

```text
jogo-da-forca-copa2026-js/
│
├── index.js
├── package.json
├── README.md
└── .gitignore
```

Todo o código JavaScript do jogo está no arquivo `index.js`.

## Personalizações implementadas

Foram implementadas as seguintes personalizações:

* Tema da Copa do Mundo 2026.
* Categorias relacionadas a seleções, jogadores, técnicos e objetos da Copa.
* Sistema de pontuação.
* Pontuação acumulada durante a sessão.
* Sistema de dica com penalidade.
* Desenho ASCII temático.
* Sistema de dicas.
* Conversão automática das entradas para maiúsculas.
* Remoção de acentos para facilitar a jogabilidade.
* Validação de entradas inválidas.
* Opção de jogar novamente.

## Melhorias futuras

Algumas funcionalidades podem ser implementadas futuramente:

* Modo para 2 jogadores.
* Ranking de melhores jogadores.
* Salvamento do ranking em arquivo JSON.
* Ampliação do banco de palavras conforme a Copa do Mundo 2026.

## Créditos e fontes de referência

As informações utilizadas como referência para a temática da Copa do Mundo 2026 foram consultadas em fontes oficiais e referenciais, incluindo:

* FIFA - páginas oficiais da Copa do Mundo 2026, equipes e classificação.
* Documentação oficial do Node.js.

As informações sobre seleções, jogadores e técnicos representam um recorte utilizado para fins educacionais no desenvolvimento do jogo e podem ser atualizadas.

## Licença

Este projeto está licenciado sob a licença MIT.
