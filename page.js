// document.getElementById("heading").innerHTML = "hello world";
// // document.getElementById("title").innerText = "dom manipulation";
// function changeText(){
//     document.getElementById("title").innerHTML = "hello world changed";
//     document.getElementById("title").style.color = "red";
// }

// function add(a,b){
//     return a+b;
// }
// console.log(add(10,20));



// const multiply = (a,b) => {
//     return a*b;
// }
// console.log(multiply(10,20));

// const divide = (a,b) => a/b;
// console.log(divide(10,20));


// console.log("Hello, World! 2");

// setTimeout(function()  {
//     console.log("Hello after 3 seconds");
// }, 3000);

// console.log("Hello, World! 1");


// const mypromise = new Promise((resolve, reject) => {
//     let success=false;
//     if(success){
//         resolve("Promise resolved successfully");
//     }else{
//         reject("Promise rejected");
//     }

// })

// mypromise.then((message) => {
//     console.log(message);
// }).catch((error) => {
//     console.log(error);
// })


// function getData() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("Data fetched successfully after 2 sec");
//         }, 2000);
//     });
// }

// async function displayData() {
//     console.log("Fetching data...");
//     const data = await getData();
//     console.log(data);
// }

// displayData();


async function getProducts() {
const response = await fetch("https://fakestoreapi.com/products")
const data = await response.json()
const productContainer = document.getElementById("productContainer")
data.forEach((item) => {
    // console.log(item.title)
productContainer.innerHTML += `<div><h2>${item.title}</h2>
<p>${item.description}</p>
<p>${item.price}</p>
<img src="${item.image}" alt="${item.title}"></div>`
})
// productContainer.innerHTML += `<h2>${item.title}</h2>
// <p>${item.description}</p>
// <p>${item.price}</p>
// <img src="${item.image}" alt="${item.title}">`
}
    






