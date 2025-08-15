const display = document.getElementById("display");
let resetNext = false;

function append(char) {
  const current = display.innerText;
  const operators = ['+', '-', '*', '/', '%'];

  if (resetNext) {
    // If user types a number or decimal after result → clear display
    if (!operators.includes(char)) {
      display.innerText = char;
    } else {
      display.innerText = current + char;
    }
    resetNext = false;
    return;
  }

  // Replace last operator if two entered in a row
  if (
    operators.includes(char) &&
    operators.includes(current.slice(-1))
  ) {
    display.innerText = current.slice(0, -1) + char;
    return;
  }

  // Prevent starting with operator
  if ((current === "0" || current === "Error") && operators.includes(char)) {
    return;
  }

  if (current === "0" || current === "Error") {
    display.innerText = char;
  } else {
    display.innerText += char;
  }
}

function clearDisplay() {
  display.innerText = "0";
  resetNext = false;
}

function deleteLast() {
  const current = display.innerText;
  if (current.length > 1) {
    display.innerText = current.slice(0, -1);
  } else {
    display.innerText = "0";
  }
}

function calculate() {
  try {
    display.innerText = eval(display.innerText);
    resetNext = true; // Set flag to clear on next input
  } catch {
    display.innerText = "Error";
    resetNext = true;
  }
}
