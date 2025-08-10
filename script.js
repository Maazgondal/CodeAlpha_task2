const display = document.getElementById("display");
const historyList = document.getElementById("historyList");
const clickSound = document.getElementById("clickSound");

// Append value to display
function append(value) {
  playSound();
  display.value += value;
}

// Calculate the result
function calculate() {
  playSound();
  try {
    const result = eval(display.value);
    addToHistory(display.value + " = " + result);
    display.value = result;
  } catch {
    display.value = "Error";
  }
}

// Clear the display
function clearDisplay() {
  playSound();
  display.value = "";
}

// Backspace
function backspace() {
  playSound();
  display.value = display.value.slice(0, -1);
}

// Add expression to history
function addToHistory(entry) {
  const li = document.createElement("li");
  li.textContent = entry;
  historyList.prepend(li);
}

// Sound effect
function playSound() {
  clickSound.currentTime = 0;
  clickSound.play();
}

// Theme toggle
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("change", () => {
  document.body.classList.toggle("dark");
});

// Keyboard support
document.addEventListener("keydown", function (e) {
  const key = e.key;
  if (!isNaN(key) || ['+', '-', '*', '/', '.'].includes(key)) {
    append(key);
  } else if (key === "Enter") {
    e.preventDefault();
    calculate();
  } else if (key === "Backspace") {
    backspace();
  } else if (key === "Escape") {
    clearDisplay();
  }
});
