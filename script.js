var a = +prompt(" sonni yozin")
var amallar = +prompt("+ , - ,* , /");
var b = +prompt(" sonni yozin");

var son;

if (amallar == "+") {
   son = a + b;
}
 else if (amallar == "-") {
   son = a - b;
}
 else if (amallar == "*") {
   son = a * b;
}
 else if (amallar == "/") {
   son = a / b;
}
alert(`javob: ${son}`);