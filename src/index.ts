const chalk = require("chalk").default;
import type types = require("./types");

const readline = require("readline");
const { checkAttempt } = require("./game");
const words = require("./words");

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const secret = words[Math.floor(Math.random() * words.length)];
const state: types.GameState = {
    secretWord: secret,
    attempts: [],
    maxAttempts: 6,
    usedLetters: new Set()

}

function displayUsedLetters() {
    const letter = Array.from(state.usedLetters).sort().join(" ");
    console.log(chalk.gray(`Letras Usadas: ${letter}`));
}

function displayFeedback() {
  state.attempts.forEach(attempt => {
        const line = attempt.map(f => {
            if (f.status === "Correct") return chalk.bgGreen.white(` ${f.letter.toUpperCase()} `);
            if (f.status === "Present") return chalk.bgYellow.black(` ${f.letter.toUpperCase()} `);
            return chalk.bgGray.white(` ${f.letter.toUpperCase()} `);
        }).join("");
    console.log(line);
  });
}

function askGuess() {

    if(state.attempts.length >= state.maxAttempts){
        console.log(chalk.red(`\nVocê perdeu! A palavra era: ${state.secretWord.toUpperCase()}`))
        rl.close();
        return;
    }


rl.question(`\nTentativa ${state.attempts.length + 1} \ ${state.maxAttempts}: `, (guess: string) => {
    guess = guess.toLowerCase();

    if (guess.length !== 5){
        console.log(chalk.red("A palavra deve ter exatamente 5 letras"))
        return askGuess();
    }

    const feedback = checkAttempt(state.secretWord, guess);
    state.attempts.push(feedback);
    guess.split("").forEach((letter: string) => state.usedLetters.add(letter));

    displayFeedback();
    displayUsedLetters()

    if (guess === state.secretWord){
        console.log(chalk.green("\nParabéns! Você acertou!"));
        rl.close();
    }else{

        askGuess();
    }
})

}

console.clear();
console.log(chalk.cyan("=== Bem-vindo ao TERMO ==="));
askGuess();

