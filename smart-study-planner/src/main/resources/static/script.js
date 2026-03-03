/*return json
function addTask() {
    const input = document.getElementById("taskInput");
    const taskTitle = input.value;

    fetch("http://localhost:8080/tasks", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: taskTitle,
            completed: false
        })
    })
    .then(response => response.json())
    .then(() => {
        input.value = "";
        loadTasks();
    });
}*/

//return html
// fetch tasks and display in HTML
// fetch tasks and display in HTML
/*fetch("http://localhost:8080/tasks")
  .then(response => response.json())
  .then(tasks => {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";
    tasks.forEach(task => {
      const li = document.createElement("li");
      li.textContent = `${task.name} - ${task.completed ? "Done" : "Not done"}`;
      taskList.appendChild(li);
    });
  });*/

const apiUrl = "http://localhost:8080/tasks";

// fetch tasks and display
function loadTasks() {
  fetch(apiUrl)
    .then(response => response.json())
    .then(tasks => {
      const taskList = document.getElementById("taskList");
      taskList.innerHTML = "";

      tasks.forEach(task => {
        const li = document.createElement("li");

    li.innerHTML = `
      ${task.task} - ${task.completed ? "Done" : "Not done"}
      <button onclick="toggleTask(${task.id})">Toggle</button>
      <button onclick="deleteTask(${task.id})">Delete</button>
    `;

        taskList.appendChild(li);
      });
    });
}

  // add new task
  function addTask() {
    const name = document.getElementById("taskName").value;
    const completed = document.getElementById("taskCompleted").checked;

    fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ task:name, completed:completed })
    })
    .then(response => response.json())
    .then(data => {
      loadTasks();
    });
}

function toggleTask(id) {
  fetch(`${apiUrl}/${id}`, {
    method: "PUT"
  }).then(() => loadTasks());
}

function deleteTask(id) {
  fetch(`${apiUrl}/${id}`, {
    method: "DELETE"
  }).then(() => loadTasks());
}

    // initial load
loadTasks();


