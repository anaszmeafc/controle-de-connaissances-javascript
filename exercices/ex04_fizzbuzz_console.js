function fizzBuzz(n){
    if(n%3 ===0){
        console.log("Fizz");
    }

     else if(n%5 ===0){
        console.log("Buzz");
    }

      else if(n%5 ===0 && n%3 ===0){
        console.log("FizzBuzz");
    }

       else{
        console.log(n);
    }
}

fizzBuzz(5);