function countDigits(n) {
    var count = 0;

    if (n === 0) {
        return 1;
    }

    while (n > 0) {
        n = (n - (n % 10)) / 10;
        count++;
    }

    return count;
}

// tests
console.log(countDigits(7));       // 1
console.log(countDigits(45678));   // 5
console.log(countDigits(100));     // 3 

