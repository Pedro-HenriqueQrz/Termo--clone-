export type LetterFeedback = "Correct" | "Present" | "Absent";

export interface AttemtpResult {
    letter: string;
    status: LetterFeedback;
}

export interface GameState {
    secretWord: string;
    attempts: AttemtpResult[][];
    maxAttempts: number;
    usedLetters: Set<string>;
}