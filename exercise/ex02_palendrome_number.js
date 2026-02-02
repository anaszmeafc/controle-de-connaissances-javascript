function isPalindromeNumber(x) {
    if (x < 0) {
        return false;
    }

    var original = x;
    var reversed = 0;

    while (x > 0) {
        var digit = x % 10;
        reversed = reversed * 10 + digit;
        x = (x - digit) / 10;
    }

    return original === reversed;
}

// test
console.log(isPalindromeNumber(1331));  // true
console.log(isPalindromeNumber(10));    // false
console.log(isPalindromeNumber(0));     // true 


