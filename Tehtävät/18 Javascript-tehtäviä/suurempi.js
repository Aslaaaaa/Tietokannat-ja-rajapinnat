const prompt = require('prompt-sync')();

function suurempi(){
    let p1 = parseFloat(prompt("Enter the first number:"));
    let p2 = parseFloat(prompt("Enter the second number:"));
    if (p1 > p2) {
        return p1 + " on suurempi";
    } else if (p2 > p1) {
        return p2 + " on suurempi";
    } else {
        return p1 + " ja " + p2 + " ovat yhtä suuret";
    }
};
console.log(suurempi());