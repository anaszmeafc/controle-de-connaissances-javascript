function lengthOfLastWord(s) {
    var length = 0;
    var i = s.length - 1;

    while (i >= 0 && s[i] === ' ') {
        i--;
    }

    while (i >= 0 && s[i] !== ' ') {
        length++;
        i--;
    }

    return length;
}

console.log(lengthOfLastWord("Hello World"));        
console.log(lengthOfLastWord("   fly me   to   ")); 
console.log(lengthOfLastWord("JavaScript"));         
