console.log("JS Loaded");
const API_URL = "https://todo-app-d6ss.onrender.com/api/tasks";

async function fetchTasks() {
  try {
    const response = await fetch(API_URL);
    const tasks = await response.json();

    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task) => {
      const li = document.createElement("li");

      li.innerHTML = `
        <span class="${task.completed ? "completed" : ""}">
          ${task.text}
        </span>

        <div>
          <button onclick="toggleTask('${task._id}', ${task.completed})">
            ✓
          </button>

          <button onclick="deleteTask('${task._id}')">
            X
          </button>
        </div>
      `;

      taskList.appendChild(li);
    });
  } catch (error) {
    console.log("Error fetching tasks:", error);
  }
}

async function addTask() {
  const input = document.getElementById("taskInput");

  if (input.value.trim() === "") return;

  try {
    await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text: input.value,
      }),
    });

    input.value = "";
    fetchTasks();
  } catch (error) {
    console.log("Error adding task:", error);
  }
}

async function toggleTask(id, completed) {
  try {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        completed: !completed,
      }),
    });

    fetchTasks();
  } catch (error) {
    console.log("Error updating task:", error);
  }
}

async function deleteTask(id) {
  try {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    fetchTasks();
  } catch (error) {
    console.log("Error deleting task:", error);
  }
}

fetchTasks();