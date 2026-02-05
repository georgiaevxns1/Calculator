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
    let result;
    if (operator === "+") {
        result = add(number1, number2);
    } else if (operator === "-") {
        result = subtract(number1, number2);
    } else if (operator === "X") {
        result = multiply(number1, number2);
    } else /* if (operator === "÷")  */{
        result = divide(number1, number2);
    }
    if (result % 1 !== 0) {
        result = Number(result.toFixed(5));
    }
    if (operator === "÷" && number2 === 0) {
        result = NaN;
    } 
    display.textContent = result;
    return result;
}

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
    if (operator !== "") {
        operate(number1, number2);
        number1 = operate(number1, number2);
        number2 = "";
    }
    operator = this.textContent;
    });
}); 

const equalBtn = document.querySelector('.equalBtn');
equalBtn.addEventListener('click', function(e) {
    if (number1 !== "" && number2 !== "" && operator !== "") {
        operate(number1, number2);
    }
});


