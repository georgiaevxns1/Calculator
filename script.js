// Operations
const add = (x, y) => x + y;
const subtract = (x, y) => x - y;
const multiply = (x, y) => x * y;
const divide = (x, y) => x / y;

let number1 = "";
let number2 = "";
let operator = "";

function operate(x, y) {
    number1 = Number(number1)
    number2 = Number(number2)
    if (operator === "+") {
        let result = add(number1, number2);
        display.textContent = result;
    } else if (operator === "-") {
        let result = subtract(number1, number2);
        display.textContent = result;
    } else if (operator === "X") {
        let result = multiply(number1, number2);
        display.textContent = result;
    } else if (operator === "÷") {
        let result = divide(number1, number2);
        display.textContent = result;
    }
}
// we need to figure out how to get the inputs into the varaìiables
// and into the functions 
// we need to then be able to start again

const display = document.querySelector('.display');
const buttons = document.querySelectorAll('.button');

buttons.forEach(button => {
    button.addEventListener('click', function(button) {
    if (operator === "") {
        display.textContent += this.textContent;
        number1 = display.textContent;    
    } else if (operator === "+" || operator === "-" || operator === "X" || operator === "÷") {
        if (number2 === "") {
            display.textContent = "";
        }
        display.textContent += this.textContent;
        number2 = display.textContent; 
    }
    });
});

const clear = document.querySelector("#buttonC");
clear.addEventListener('click', function(e) {
    display.textContent = "";
    number1 = "";
    number2 = "";
    operator = "";
});

const operators = document.querySelectorAll('.operator');
operators.forEach(button => {
    button.addEventListener('click', function(button) {
    operator = this.textContent;
    });
});

const equalBtn = document.querySelector('.equalBtn');
equalBtn.addEventListener('click', function(e) {
    operate(number1, number2);
});





