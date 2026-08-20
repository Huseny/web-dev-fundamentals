/**
 * ============================================================================
 * LESSON 4.5: ASYNCHRONOUS JAVASCRIPT, FETCH API & ERROR HANDLING
 * ============================================================================
 * 
 * 💡 MENTAL MODEL FOR BEGINNERS:
 * - `fetch("https://...")` sends a network request over the internet.
 * - Because internet requests take time, `fetch()` returns a `Promise` (an I.O.U. 
 *   guarantee that data or an error will arrive later).
 * - `async` / `await` lets us write asynchronous code that reads cleanly like 
 *   normal synchronous code, without confusing nested callbacks!
 */

// 1. Select DOM elements
const fetchBtn = document.querySelector("#fetch-btn");
const statusContainer = document.querySelector("#status-container");
const usersList = document.querySelector("#users-list");

// 2. Asynchronous API Fetch Function
async function loadUsersFromAPI() {
  // A) Reset UI and show Loading spinner/indicator:
  statusContainer.innerHTML = '<p class="loading">⏳ Fetching live users from REST API, please wait...</p>';
  usersList.innerHTML = "";
  fetchBtn.disabled = true; // Disable button to prevent spamming multiple requests

  try {
    // B) SEND NETWORK REQUEST:
    // `await` pauses execution inside this function until the server sends HTTP headers:
    const response = await fetch("https://jsonplaceholder.typicode.com/users?_limit=5");
    
    // C) CHECK HTTP STATUS CODE:
    // `response.ok` is true if status code is between 200 and 299.
    // If status is 404 (Not Found) or 500 (Server Error), throw an error manually!
    if (!response.ok) {
      throw new Error(`HTTP Request Failed with Status ${response.status} (${response.statusText})`);
    }

    // D) PARSE JSON RESPONSE BODY:
    // The data arrives as raw text strings over the wire; `.json()` converts it into JavaScript Objects!
    const users = await response.json();

    // E) RENDER USERS INTO THE DOM:
    statusContainer.innerHTML = `<p style="color: #16a34a; font-weight: 700;">✓ Successfully loaded ${users.length} users!</p>`;
    
    users.forEach((user) => {
      // Create a new <li> element in memory:
      const li = document.createElement("li");
      li.className = "user-item";
      
      // Inject sanitized HTML:
      li.innerHTML = `
        <div>
          <strong>${user.name}</strong> 
          <span style="color: #64748b; font-size: 0.85rem;">(@${user.username})</span>
        </div>
        <a href="mailto:${user.email}" style="color: #2563eb; text-decoration: none; font-weight: 500;">
          ${user.email}
        </a>
      `;
      
      // Attach the <li> to the <ul> on the page:
      usersList.appendChild(li);
    });

  } catch (error) {
    // F) GRACEFUL ERROR HANDLING:
    // If user's internet is offline or server crashes, show friendly error message:
    statusContainer.innerHTML = `<div class="error">❌ Could not fetch data: ${error.message}</div>`;
  } finally {
    // G) CLEANUP:
    // The `finally` block ALWAYS executes, whether request succeeded or failed:
    fetchBtn.disabled = false;
  }
}

// 3. Attach Click Event
fetchBtn.addEventListener("click", loadUsersFromAPI);
