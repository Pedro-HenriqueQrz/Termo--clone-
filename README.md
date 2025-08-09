# Termo (Clone)

Este projeto é uma cópia do famoso jogo brasileiro Termo, desenvolvido em Node.js e TypeScript para rodar no terminal.

## Como jogar
- O objetivo é adivinhar uma palavra secreta de 5 letras em até 6 tentativas.
- Após cada tentativa, o jogo mostra o feedback de cada letra:
  - 🟩 Letra correta e na posição correta
  - 🟨 Letra correta, mas na posição errada
  - Cinza: letra não está na palavra
- Letras já utilizadas são exibidas para ajudar o jogador.

## Instalação
1. Clone o repositório:
   ```sh
   git clone <url-do-repo>
   cd termo
   ```
2. Instale as dependências:
   ```sh
   npm install
   ```

## Como compilar e executar
1. Compile o projeto:
   ```sh
   npm run build
   ```
2. Execute o jogo:
   ```sh
   npm start
   ```

## Estrutura do projeto
- `src/` — Código-fonte TypeScript
- `dist/` — Arquivos compilados JavaScript
- `package.json` — Scripts e dependências
- `tsconfig.json` — Configuração do TypeScript

## Dependências principais
- [chalk](https://www.npmjs.com/package/chalk) — Cores no terminal
- [typescript](https://www.npmjs.com/package/typescript)

## Licença
Projeto para fins de estudo, sem fins lucrativos.
