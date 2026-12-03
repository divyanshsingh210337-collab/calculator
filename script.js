const display = document.querySelector("#display");
const buttons = document.querySelector(".buttons");

let current = "0";
let previous = null;
let operator = null;
let startNewNumber = false;

function updateDisplay() {
  display.value = current;
}

function calculate() {
  const a = Number(previous);
  const b = Number(current);
  let result;

  if (operator === "+") result = a + b;
  else if (operator === "-") result = a - b;
  else if (operator === "*") result = a * b;
  else if (operator === "/") {
    if (b === 0) {
      current = "Cannot divide by zero";
      previous = null;
      operator = null;
      startNewNumber = true;
      updateDisplay();
      return;
    }
    result = a / b;
  }

  current = String(Number(result.toPrecision(12)));
  previous = null;
  operator = null;
  startNewNumber = true;
  updateDisplay();
}

buttons.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const value = button.dataset.value;
  const action = button.dataset.action;

  if (action === "clear") {
    current = "0";
    previous = null;
    operator = null;
    startNewNumber = false;
  } else if (action === "delete") {
    if (startNewNumber || current === "Cannot divide by zero") {
      current = "0";
      startNewNumber = false;
    } else {
      current = current.length > 1 ? current.slice(0, -1) : "0";
    }
  } else if (action === "equals") {
    if (operator !== null && previous !== null) calculate();
  } else if (["+", "-", "*", "/"].includes(value)) {
    if (operator !== null && !startNewNumber) calculate();
    previous = current;
    operator = value;
    startNewNumber = true;
  } else if (value !== undefined) {
    if (current === "Cannot divide by zero") current = "0";

    if (startNewNumber) {
      current = value === "." ? "0." : value;
      startNewNumber = false;
    } else if (value === ".") {
      if (!current.includes(".")) current += ".";
    } else {
      current = current === "0" ? value : current + value;
    }
  }

  updateDisplay();
});