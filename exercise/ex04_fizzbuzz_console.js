function fizzBuzz(n) {
    for (var i = 1; i <= n; i++) {

        if (i % 3 === 0 && i % 5 === 0) {
            console.log("FizzBuzz");
        }
        else if (i % 3 === 0) {
            console.log("Fizz");
        }
        else if (i % 5 === 0) {
            console.log("Buzz");
        }
        else {
            console.log(i);
        }
    }
}

//  tests
console.log("=== Test n = 3 ===");
fizzBuzz(3);
console.log("=== Test n = 10 ===");
fizzBuzz(10);
console.log("=== Test n = 15 (cas limite FizzBuzz) ===");
fizzBuzz(15);


