// Reference to calculator display
const display = document.getElementById("display");

// Helper functions
function getDisplay() {
  return display.innerText;
}
function setDisplay(value) {
  display.innerText = value;
}
function clearAll() {
  setDisplay("");
}
function backspace() {
  let output = getDisplay();
  setDisplay(output.slice(0, -1));
}
function calculate() {
  try {
    let result = eval(getDisplay());
    setDisplay(result);
  } catch {
    setDisplay("Error");
  }
}

// --- Button Click Handling ---
const buttons = document.querySelectorAll("#keyboard button");
buttons.forEach((btn) => {
  btn.addEventListener("click", () => handleInput(btn.id));
});

// --- Keyboard Handling ---
document.addEventListener("keydown", (event) => {
  const key = event.key;

  if ((key >= "0" && key <= "9") || "+-*/.%".includes(key)) {
    handleInput(key);
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    handleInput("=");
  } else if (key === "Backspace") {
    handleInput("Backspace");
  } else if (key.toLowerCase() === "c") {
    handleInput("clear");
  } else if (key === ".") {
    handleInput(".");
  }
});

// --- Common Input Handler for Buttons & Keyboard ---
function handleInput(id) {
  let output = getDisplay();

  if (id === "clear") {
    clearAll();
  } else if (id === "Backspace") {
    backspace();
  } else if (id === "=") {
    calculate();
  } else {
    setDisplay(output + id);
  }
}
