
//exercice 1: findword
function findword(){
let word = "javascript";
let match = "a";
for(let i = 3; i < 10; i--){
    let s ="Hello, World!";

     for (let i = 0; i < word.length; i++) {
        if (word[i] === match) {
            console.log('trouvé the', match, 'at', i);
        } else {
            console.log("pas trouvé", i);
        }
 
   }}
   
   // Appel de la fonction
findword('test', 't');
}
//exercice 2 :palindrome
function isPalindrome(str) {
    const len = str.length;
    for (let i = 0; i < len / 2; i++) {
        if (str[i] !== str[len - 1 - i]) {
            return false;
        }
    }
    return true;}




//exercice 3Counts digits in a number
let number = 1234567890;
function countDigits(number){ 
    let count = 0;
    while(number != 0){
        number = Math.floor(number / 10);
        count++;
    console.log(count);
    return count;
    }
}






//exercice 4
let n = 5;
function Fizzbuzz(){
    for(let i=1; i<=n; i++);
    if(n%3===0){
        console.log("Fizz")
    } else if(n%5===0){console.log("Buzz");

    }
    else if(n%3===0 && n%5===0){console.log("FizzBuzz");}


return n}
