// 1. Select DOM Elements
const counterDisplay = document.querySelector("#counter-value");
const incrementBtn = document.querySelector("#increment-btn");
const decrementBtn = document.querySelector("#decrement-btn");
const resetBtn = document.querySelector("#reset-btn");

// 2. Application State
let count = 0;

// 3. Render / Update DOM Function
function updateUI() {
  counterDisplay.textContent = count;

  // Toggle dynamic CSS classes based on state
  if (count > 0) {
    counterDisplay.className = "counter positive";
  } else if (count < 0) {
    counterDisplay.className = "counter negative";
  } else {
    counterDisplay.className = "counter";
  }
}

// 4. Attach Event Listeners
incrementBtn.addEventListener("click", () => {
  count++;
  updateUI();
});

decrementBtn.addEventListener("click", () => {
  count--;
  updateUI();
});

resetBtn.addEventListener("click", () => {
  count = 0;
  updateUI();
});
