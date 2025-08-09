
import type { AttemtpResult } from "./types";


function checkAttempt(secret: string, guess: string): AttemtpResult[] {
	const result: AttemtpResult[] = [];

    for(let i = 0; i < guess.length; i++){
        const latter = guess[i] ?? '';
        if (latter === secret[i]) {
            result.push({letter: latter, status: "Correct"});
        }else if(secret.includes(latter)){
            result.push({letter: latter, status: "Present"});
        }else{
            result.push({ letter: latter, status: "Absent"})
        }
    }

    return result;
}

module.exports = { checkAttempt };

