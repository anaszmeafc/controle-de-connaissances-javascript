var x = 234;
var original = x;
var envers = 0;

while (x > 0) {
  var nombre = x % 10;
  envers = envers * 10 + nombre;
  x = Math.floor(x / 10);
}

if (original === envers) {
  console.log("Palindrome");
} else {
  console.log("pas palindrome");
}