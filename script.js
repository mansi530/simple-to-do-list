const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const deleteBtn = document.getElementById("deleteBtn");
const taskList = document.getElementById("taskList");

// Add new task
addBtn.onclick = function () {
  const text = taskInput.value.trim();
  if (text === "") return;

  const li = document.createElement("li");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  const label = document.createElement("label");
  label.textContent = text;

  li.appendChild(checkbox);
  li.appendChild(label);
  taskList.appendChild(li);

  taskInput.value = "";
};

// Delete completed tasks
deleteBtn.onclick = function () {
  const tasks = document.querySelectorAll("#taskList li");
  for (let task of tasks) {
    const checkbox = task.querySelector("input");
    if (checkbox.checked) {
      task.remove();
    }
  }
};

// Press Enter to add task
taskInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addBtn.click();
  }
});
