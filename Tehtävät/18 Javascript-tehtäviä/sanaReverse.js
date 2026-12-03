const prompt = require('prompt-sync')();

function palindromi() {
    let sana = prompt("Enter your word:");
    

    if (sana === sana.split("").reverse().join("")) {
        return "Sana on palindromi"
    } else {
        return "Sana ei ole palindromi"
    }
};
console.log(palindromi());