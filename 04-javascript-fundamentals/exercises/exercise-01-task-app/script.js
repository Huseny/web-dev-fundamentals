// Starter code with TODOs
const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");

let tasks = [];

function renderTasks() {
  taskList.innerHTML = "";
  // TODO: Loop through `tasks` array, create <li> elements, and append to `taskList`
}

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  // TODO: Add new task object { id: Date.now(), text: taskInput.value, completed: false }
  // TODO: Call renderTasks()
});
