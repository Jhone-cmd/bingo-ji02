# 🎰 Bingo do JI02

O **Bingo do JI02** é uma aplicação web moderna, responsiva e de alta performance desenvolvida para automação e gerenciamento de sorteios de bingo. O sistema foi projetado para ocupar a área máxima visível da tela, oferecendo excelente legibilidade tanto em ambientes claros quanto escuros através de um sistema nativo de troca de temas (*Dark/Light Mode*).

---

## 🚀 Demonstração do Layout

O sistema utiliza uma distribuição inteligente em três colunas com largura dinâmica para garantir o maior aproveitamento visual do tabuleiro:

* **Coluna Esquerda (Controles):** Configuração do total de pedras, exibição gigante do último número sorteado, botões de ação e estatísticas em tempo real.
* **Coluna Central (Tabuleiro Geral):** Painel massivo contendo todas as células numéricas divididas proporcionalmente pelas colunas **B-I-N-G-O**.
* **Coluna Direita (Ordem de Saída):** Histórico cronológico vertical mostrando os últimos números na exata sequência em que saíram.

---

## ✨ Funcionalidades Principais

* **Sorteio Inteligente sem Repetição:** Algoritmo baseado em manipulação de Arrays em memória que impossibilita o sorteio do mesmo número duas vezes na mesma rodada.
* **Capacidade Dinâmica Adaptável:** Permite alterar o número máximo de pedras (ex: 75, 90, 150 ou até 500). O tabuleiro se reconstrói sozinho.
* **Cálculo Proporcional de Letras (B-I-N-G-O):** A divisão das letras não é estática. Se o usuário escolher 100 números, o script divide matematicamente 20 números para cada letra.
* **Destaque Visual Pulsante (*Latest Draw*):** O último número sorteado pisca em vermelho no tabuleiro e assume o topo da lista de histórico para rápida identificação.
* **Números Sempre Visíveis:** Os números que ainda não foram sorteados ficam na cor branca com alto contraste, permitindo que os jogadores saibam quais pedras ainda estão no globo.
* **Foco Automático de Tela (*Auto-scroll*):** Quando um número é sorteado, a tela faz um movimento suave automático até a célula correspondente no tabuleiro.
* **Interruptor de Tema (Switch Mode):** Alternância instantânea entre Tema Escuro (Grafite/Preto) e Tema Claro (Cinza/Branco) preservando o desempenho.

---

## 📁 Arquitetura do Projeto e Estrutura de Código

A aplicação foi construída utilizando a tríade padrão da Web (`HTML5`, `CSS3` e `JavaScript ES6`), sem a necessidade de instalar nenhuma biblioteca ou framework externo.

### 1. Estrutura de Marcação (`index.html`)
O HTML utiliza tags semânticas para organizar a acessibilidade e a divisão em colunas:
* `<header>`: Contém o título do Bingo e o container do switch selector (`.theme-switch-wrapper`).
* `.main-layout`: Bloco em Grid que encapsula as três divisões da tela.
* `.control-panel`: Agrupa os inputs de configuração, a área `.display-box` do número gigante e as estatísticas.
* `.history-panel`: Define os contêineres verticais estruturados para receberem as células injetadas pelo JavaScript.
* `.sequence-panel`: Composto por uma lista desordenada (`<ul id="sequence-list">`) manipulada dinamicamente.

### 2. Estilização e Temas com Variáveis (`style.css`)
O design foca no conceito de **Aproveitamento Total da Tela (`98vw`)** e utiliza propriedades avançadas do CSS:
* **CSS Custom Properties (Variáveis):** Facilita a mudança de temas gerenciando cores de fundo (`--bg-body`), cards (`--bg-card`) e textos (`--text-main`) em um único bloco centralizado (`:root` e `.dark-theme`).
* **CSS Grid & Flexbox:** O layout se expande até `1800px` de largura horizontal. As células se autoajustam em formato de grade flexível através de `grid-template-columns: repeat(auto-fill, minmax(50px, 1fr))`.
* **Animação de Pulso (@keyframes):** Aplica um efeito de aproximação (`scale`) e sombra luminosa na célula recém-sorteada.
* **Media Queries (Responsividade):** Caso a aplicação seja aberta em tablets ou telas verticais, as colunas se reorganizam automaticamente empilhando-se de forma elegante.

### 3. Lógica de Controle (`script.js`)
O comportamento dinâmico é inteiramente gerenciado por eventos nativos:
* **`DOMContentLoaded`**: Inicializa a lógica apenas após a renderização segura do DOM.
* **`initGame()`**: Acionada na inicialização ou no reset. Popula o array de números disponíveis usando `Array.from()` e limpa o layout anterior.
* **`drawNumber()`**: Executa o cálculo aleatório (`Math.random()`), remove a pedra da memória usando `.splice()` (garantindo a não-repetição) e utiliza o método `.prepend()` para empurrar o novo histórico para o topo visual da tela.

---

## 🛠️ Como Executar o Projeto

1. Baixe os arquivos do projeto (`index.html`, `style.css`, `script.js`).
2. Coloque todos os três arquivos **na mesma pasta/diretório**.
3. Dê um duplo clique no arquivo `index.html` para abri-lo diretamente em qualquer navegador moderno (Google Chrome, Edge, Firefox, Safari).
*Não é necessário configurar servidores, node_modules ou conexão com a internet.*

---

## 📄 Termos de Licença

Este projeto está sob a licença **MIT**. Você é livre para utilizar, modificar, distribuir e comercializar o código para fins privados ou comerciais, desde que inclua o aviso de direitos autorais original.

```text
MIT License

Copyright (c) 2026 Equipe Bingo JI02

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.