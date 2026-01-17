// Q1️⃣

// Ek function greet() banao jo console me ye print kare:
// 👉 "Hello, welcome to JavaScript"

function greet () {
    console.log("Hello, welcome to javaScript")
}
greet()

// Q2️⃣

// Ek function showName() banao
// function ke andar apna naam print karo
// function ko 2 dafa call karo

function showName () {
    console.log("Aaliyan")
}
showName()
showName()

// Q3️⃣

// Ek function animalRun() banao
// ek parameter lo animalName
// console me print ho:
// 👉 "Dog is running"
// Function ko 3 different animals ke sath call karo

function animalRun (animalName) {
    console.log(`${animalName} is running`)
}
animalRun("Dog")
animalRun("Cat")
animalRun("Horse")

// Q4️⃣
// Ek function addNumbers() banao
// 2 parameters lo
// unka sum print karo
// Function ko:
// addNumbers(3, 4)
// addNumbers(10, 20)
// ke sath call karo

function addNumbers(sum1, sum2) {
    console.log(sum1, sum2)
}
addNumbers(3, 4)
addNumbers(10, 20)

// 🧩 Part 3: Function Expression
// Q5️⃣
// Function expression ka use karke ek function banao
// variable ka naam sayHi ho
// console me print ho:
// 👉 "Hi, how are you?"

let sayHi = function () {
    console.log("Hi, how ar you?")
}
sayHi()

// 🧩 Part 4: Arrow Function
// Q6️⃣
// Arrow function banao jiska naam multiply ho
// 2 numbers lo
// unka multiply result print karo
// Example call:
// multiply(4, 5)
let multiply = (val1, val2) => {
    console.log(val1 * val2)
}
multiply(4, 5)

// 🧩 Part 5: Default Parameters
// Q7️⃣
// Ek function totalPrice() banao
// parameters: price = 100, tax = 10
// total calculate karke print karo
// Function ko:
// bina arguments
// aur phir custom arguments ke sath call karo
function totalPrice (price = 100, tax = 10) {
    console.log(price + tax)
}
totalPrice()
totalPrice(10, 20)

// 🧩 Part 6: Rest Parameter
// Q8️⃣
// Ek function allNumbers() banao
// rest parameter (...nums) use karo
// console me poora array print karo
// Function call example:
// allNumbers(1, 2, 3, 4, 5)
function allNumbers(...nums) {
    console.log(nums)
}
allNumbers(1,2,3,4,5)

// 🧩 Part 7: Interview Style Question
// Q9️⃣
// Ek function checkEvenOdd() banao
// ek number lo
// agar even ho to print: "Even Number"
// warna print: "Odd Number"
function checkEvenOdd(num) {
    if (num % 2 === 0) {
        console.log("Even Number")
    } else {
        console.log("Odd Number")
    }
}
