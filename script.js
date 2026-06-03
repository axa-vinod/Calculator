const display = document.getElementById("display");

let firstNumber = "";
let secondNumber = "";
let operator = "";
let resultDisplayed = false;

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return "Cannot divide by 0";
    }
    return a / b;
}

function operate(op, a, b) {
    a = Number(a);
    b = Number(b);

    switch (op) {
        case "+":
            return add(a, b);
        case "-":
            return subtract(a, b);
        case "*":
            return multiply(a, b);
        case "/":
            return divide(a, b);
        default:
            return null;
    }
}

function updateDisplay(value) {
    display.textContent = value;
}

// Number Buttons
document.querySelectorAll(".number").forEach(button => {
    button.addEventListener("click", () => {

        // Start new calculation if result was displayed
        if (resultDisplayed && operator === "") {
            firstNumber = "";
            secondNumber = "";
            updateDisplay("");
            resultDisplayed = false;
        }

        if (operator === "") {
            firstNumber += button.textContent;
            updateDisplay(firstNumber);
        } else {
            secondNumber += button.textContent;
            updateDisplay(
                firstNumber + " " +
                operator + " " +
                secondNumber
            );
        }
    });
});

// Operator Buttons
document.querySelectorAll(".operator").forEach(button => {
    button.addEventListener("click", () => {

        if (firstNumber === "") return;

        // Change operator if pressed consecutively
        if (secondNumber === "") {
            operator = button.textContent;
            updateDisplay(firstNumber + " " + operator);
            return;
        }

        // Perform chained calculations
        let result = operate(
            operator,
            firstNumber,
            secondNumber
        );

        if (typeof result === "number") {
            result = Math.round(result * 1000000) / 1000000;
        }

        updateDisplay(result);

        firstNumber = result.toString();
        secondNumber = "";
        operator = button.textContent;

        resultDisplayed = false;
    });
});

// Equals Button
document.getElementById("equals").addEventListener("click", () => {

    if (
        firstNumber === "" ||
        secondNumber === "" ||
        operator === ""
    ) {
        return;
    }

    let result = operate(
        operator,
        firstNumber,
        secondNumber
    );

    if (typeof result === "number") {
        result = Math.round(result * 1000000) / 1000000;
    }

    updateDisplay(result);

    firstNumber = result.toString();
    secondNumber = "";
    operator = "";

    resultDisplayed = true;
});

// Clear Button
document.querySelector(".clear").addEventListener("click", () => {

    firstNumber = "";
    secondNumber = "";
    operator = "";
    resultDisplayed = false;

    updateDisplay("0");
});