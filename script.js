// Operations
const add = (x, y) => x + y;
const subtract = (x, y) => x - y;
const multiply = (x, y) => x * y;
const divide = (x, y) => x / y;

let number1 = "";
let number2 = "";
let operator = "";

function operate(x, y, operator) {
    if (operator === "+") return add(x,y);
    if (operator === "-") return subtract(x,y);
    if (operator === "*") return multiply(x,y);
    if (operator === "*") return divide(x,y);
}
// we need to figure out how to get the inputs into the varaìiables
// and into the functions 
// we need to then be able to start again

const display = document.querySelector('.display');

const btn1 = document.querySelector('.btn1');
btn1.addEventListener('click', () => {
    number1 = 1; // ?????
    
});
const btn2 = document.querySelector('.btn2');
btn2.addEventListener('click', () => {
    number1 = 2; // ?????
});
const btn3 = document.querySelector('.btn3');
btn3.addEventListener('click', () => {
    number1 = 3; /// ????
});






