const fetchBtn = document.querySelector("#fetch-btn");
const statusContainer = document.querySelector("#status-container");
const usersList = document.querySelector("#users-list");

async function loadUsers() {
  // 1. Reset UI and show Loading indicator
  statusContainer.innerHTML = '<p class="loading">⏳ Fetching users from API...</p>';
  usersList.innerHTML = "";
  fetchBtn.disabled = true;

  try {
    // 2. Perform network request
    const response = await fetch("https://jsonplaceholder.typicode.com/users?_limit=5");
    
    // Check if HTTP response status is ok (200-299)
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
    }

    // 3. Parse JSON response body
    const users = await response.json();

    // 4. Render users into the DOM
    statusContainer.innerHTML = `<p style="color: #16a34a; font-weight: 600;">✓ Successfully loaded ${users.length} users!</p>`;
    
    users.forEach((user) => {
      const li = document.createElement("li");
      li.className = "user-item";
      li.innerHTML = `
        <div>
          <strong>${user.name}</strong> 
          <span style="color: #64748b; font-size: 0.85rem;">(@${user.username})</span>
        </div>
        <a href="mailto:${user.email}" style="color: #2563eb; text-decoration: none;">${user.email}</a>
      `;
      usersList.appendChild(li);
    });

  } catch (error) {
    // 5. Gracefully catch network / runtime errors
    statusContainer.innerHTML = `<div class="error">❌ Failed to fetch users: ${error.message}</div>`;
  } finally {
    fetchBtn.disabled = false;
  }
}

fetchBtn.addEventListener("click", loadUsers);
