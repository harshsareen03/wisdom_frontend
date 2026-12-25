// console.log("Welcome to the Travel Web Application!");
// // let a=5
// // let b=10
// // let sum=a+b
// // console.log("The sum of a and b is: " + sum);


// // 1) arithmetic operator
// '+,-,*,/,%,**'
// // 2)assignment operator
// '=,+=,-=,*=,/=,%=,**='
// // 3) comparison operator
// '==,===,!=,!==,>,<,>=,<='
// // 4) logical operator
// '&&,||,!'
// // 5)bitwise operator
// '&,|,^,~,<<,>>'
// // 6)ternary operator
// '?:'
// // 7)string operator
// '+'
// // 8)special operator
// ',,delete,typeof,void'

// var x=10
// var x=20
// console.log(x); // 20
// {
//      x=30
//     console.log("Inside block scope, x: " + x); // 30
// }
// console.log("Outside block scope, x: " + x); // 10


// const a=10
// function greet(name) {
//     const a= 5;
//     console.log("Hello, " + name + "!"+ a);
// }
// greet("Alice"); // Output: Hello, Alice! 5

// let a=10
// a=80
// console.log(a)

// const c='hj'
// console.log(c)

// // var-function scope
// if(true){
//     var b=20
//     // console.log(b)
// }
// console.log(b) // ReferenceError: b is not defined

// // let-block scope
// let c=10
// if(true){
//     let c=30
//     console.log(c)
// }
// console.log(c) // ReferenceError: c is not defined
// // const-block scope
// const d=10
// if(true){
//     const d=40
//     console.log(d)
// }
// console.log(d) // ReferenceError: d is not defined

// if (hour < 18) {
//   greeting = "Good day";
// }
// let hour = 30
// let greeting ;
// if (hour < 18) {
//   greeting = "Good day";
// }
// else {
//   greeting = "Good evening";
// }
// console.log(greeting) // Output: Good day

// let age = 15;
// let text = "You can Not drive";

// if (age >= 18) {
//   text = "You can drive";
// }
// else {
//   text = "You can Not drive";
// }

// console.log(text); // Output: You can drive

// let age = 16;
// let country = "india";
// let text = "You can Not drive!";

// if (country == "USA") {
//   if (age >= 16) {
//     text = "You can drive!";
//   }
// }
// console.log(text); // Output: You can drive!
let age = 12;
let country = "india";
let text = "You can Not drive!";

if (country == "india" && age >= 16) {
  text = "You can drive!";
}
console.log(text); // Output: You can drive!