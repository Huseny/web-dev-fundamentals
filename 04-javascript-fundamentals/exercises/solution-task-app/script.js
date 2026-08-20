// 1. DOM Elements
const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const emptyState = document.querySelector("#empty-state");

const STORAGE_KEY = "devforge_tasks";

// 2. Load Tasks from LocalStorage or initialize empty array
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [
  { id: 1, text: "Learn HTML5 semantics", completed: true },
  { id: 2, text: "Master CSS Flexbox & Grid", completed: true },
  { id: 3, text: "Practice JavaScript DOM manipulation", completed: false },
];

function saveToLocalStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// 3. Render function
function renderTasks() {
  taskList.innerHTML = "";

  if (tasks.length === 0) {
    emptyState.style.display = "block";
  } else {
    emptyState.style.display = "none";
  }

  tasks.forEach((task) => {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = (task.completed ? "✓ " : "○ ") + task.text;
    span.addEventListener("click", () => toggleTask(task.id));

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      deleteTask(task.id);
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

function addTask(text) {
  const newTask = {
    id: Date.now(),
    text: text.trim(),
    completed: false,
  };
  tasks.push(newTask);
  saveToLocalStorage();
  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveToLocalStorage();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveToLocalStorage();
  renderTasks();
}

// 4. Form Submit Listener
taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!taskInput.value.trim()) return;
  addTask(taskInput.value);
  taskInput.value = "";
  taskInput.focus();
});

// Initial Render
renderTasks();
