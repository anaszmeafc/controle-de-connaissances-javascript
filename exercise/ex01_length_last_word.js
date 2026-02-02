function lengthOfLastWord(s) {
    var i = s.length - 1;
    var length = 0;

    while (i >= 0 && s[i] === " ") {
        i--;
    }

    while (i >= 0 && s[i] !== " ") {
        length++;
        i--;
    }

    return length;
}

console.log(lengthOfLastWord("Bonjour tout le monde")); // 5
console.log(lengthOfLastWord("Code"));   // 4               
console.log(lengthOfLastWord("   espace   ")); // 6