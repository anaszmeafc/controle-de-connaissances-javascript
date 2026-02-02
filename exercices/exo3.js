function countDigits(n) {
    if (n === 0) return 1;

    var count = 0;

    while (n > 0) {
        count++;
        n = Math.floor(n / 10); 
    }

    return count;
}


console.log(countDigits(123));   
console.log(countDigits(9));     
console.log(countDigits(1000));  
console.log(countDigits(0));     
