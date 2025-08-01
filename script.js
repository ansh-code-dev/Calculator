const display = document.getElementById("display");

// Append numbers and operators to display
function appendValue(val) {
  display.value += val;
}

// Clear the entire display
function clearDisplay() {
  display.value = "";
}

// Delete last character
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

// Calculate the result
function calculate() {
  try {
    let input = display.value;

    // Replace symbols with JavaScript-compatible functions
    let expression = input
      .replace(/√/g, "Math.sqrt")
      .replace(/sin/g, "Math.sin")
      .replace(/cos/g, "Math.cos")
      .replace(/tan/g, "Math.tan")
      .replace(/log/g, "Math.log10") // log base 10
      .replace(/π/g, "Math.PI");

    const result = eval(expression); // Evaluate the expression
    display.value = result;

    logCalculation(input, result); // Add to log
  } catch {
    display.value = "Error"; // If invalid expression
  }
}

// Append functions like sin, cos, etc.
function appendFunction(func) {
  if (func === "sqrt") appendValue("√(");
  else appendValue(func + "(");
}

// Append π symbol
function appendPi() {
  appendValue("π");
}

// Add input and result to the log
function logCalculation(input, output) {
  const logDiv = document.getElementById("log");
  const entry = `Input: ${input}\nOutput: ${output}\n`;
  logDiv.textContent += entry + "\n";
  logDiv.scrollTop = logDiv.scrollHeight; // Scroll to bottom
}

// Clear log history
function clearLog() {
  document.getElementById("log").textContent = "";
}

// Keyboard support and key highlighting
document.addEventListener("keydown", function (e) {
  const key = e.key;
  const btn = document.querySelector(`button[data-key="${key}"]`);

  // Highlight the button briefly
  if (btn) {
    btn.classList.add("active");
    setTimeout(() => btn.classList.remove("active"), 100);
  }

  // Allow number and operator input from keyboard
  if (!isNaN(key) || "+-*/.%().".includes(key)) {
    appendValue(key);
  } else if (key === "Enter") {
    calculate();
  } else if (key === "Backspace") {
    deleteLast();
  } else if (key === "Escape") {
    clearDisplay();
  }
});
