const display = document.getElementById("display");

function appendNumber(number) {
  if (display.textContent === "0") {
    display.textContent = number;
  } else {
    display.textContent += number;
  }
}

function appendOperator(operator) {
  const lastChar = display.textContent.slice(-1);
  if ("+-*/".includes(lastChar)) return;
  display.textContent += operator;
}

function clearDisplay() {
  display.textContent = "0";
}

function backspace() {
  if (display.textContent.length === 1) {
    display.textContent = "0";
  } else {
    display.textContent = display.textContent.slice(0, -1);
  }
}

function calculate() {
  try {
    display.textContent = eval(display.textContent);
  } catch {
    display.textContent = "Error";
  }
}

// Keyboard support
document.addEventListener("keydown", (event) => {
  if (!isNaN(event.key)) appendNumber(event.key);
  if ("+-*/".includes(event.key)) appendOperator(event.key);
  if (event.key === "Enter") calculate();
  if (event.key === "Backspace") backspace();
  if (event.key === "Escape") clearDisplay();
  if (event.key === ".") appendNumber(".");
});
