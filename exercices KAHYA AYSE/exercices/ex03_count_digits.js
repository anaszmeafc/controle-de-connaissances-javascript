var n = 1300;
var counter = 0;

while(n > 1){
  n = n / 10;
  counter ++;
  if(n === 1){
    counter+=1;
  }
}

console.log(counter);