/**
 * ============================================================================
 * LESSON 4.2: JAVASCRIPT DOM MANIPULATION & STATE CYCLES
 * ============================================================================
 * 
 * 💡 MENTAL MODEL FOR BEGINNERS:
 * Web applications follow a simple 3-step cycle:
 * 1. STATE (The data in memory: `let count = 0`)
 * 2. EVENT (The user clicks a button)
 * 3. RENDER (Update the DOM to match the new state)
 */

// ----------------------------------------------------------------------------
// STEP 1: SELECT DOM ELEMENTS
// ----------------------------------------------------------------------------
// `document.querySelector("#id")` finds the first HTML element matching the CSS selector.
const counterDisplay = document.querySelector("#counter-value");
const incrementBtn = document.querySelector("#increment-btn");
const decrementBtn = document.querySelector("#decrement-btn");
const resetBtn = document.querySelector("#reset-btn");

// ----------------------------------------------------------------------------
// STEP 2: DEFINE THE APPLICATION STATE
// ----------------------------------------------------------------------------
// `count` stores our single source of truth for the counter number.
let count = 0;

// ----------------------------------------------------------------------------
// STEP 3: RENDER / UI UPDATE FUNCTION
// ----------------------------------------------------------------------------
// This function synchronizes the HTML DOM with our JavaScript `count` variable.
function updateUI() {
  // Update the text inside the <div> element:
  counterDisplay.textContent = count;

  // Dynamically toggle CSS classes based on number state:
  if (count > 0) {
    counterDisplay.className = "counter positive"; // Turns text green
  } else if (count < 0) {
    counterDisplay.className = "counter negative"; // Turns text red
  } else {
    counterDisplay.className = "counter";          // Default neutral color
  }
}

// ----------------------------------------------------------------------------
// STEP 4: ATTACH EVENT LISTENERS
// ----------------------------------------------------------------------------
// `addEventListener("click", callbackFunction)` waits for the user to click
// the button, updates the state, and calls `updateUI()`.

incrementBtn.addEventListener("click", () => {
  count++;      // Increase count by 1
  updateUI();   // Re-render UI
});

decrementBtn.addEventListener("click", () => {
  count--;      // Decrease count by 1
  updateUI();   // Re-render UI
});

resetBtn.addEventListener("click", () => {
  count = 0;    // Reset count to 0
  updateUI();   // Re-render UI
});
