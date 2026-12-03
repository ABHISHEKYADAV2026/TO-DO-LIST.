
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const taskCount = document.getElementById("taskCount");
const completedCount = document.getElementById("completedCount");
const emptyMessage = document.getElementById("emptyMessage");

// Load saved tasks
let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];

// Save tasks in localStorage
function saveTasks() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
    displayTasks();
}

// Display all tasks
function displayTasks() {

    taskList.innerHTML = "";

    let pending = 0;
    let completed = 0;

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        const leftDiv = document.createElement("div");
        leftDiv.className = "task-left";

        // Checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.done;

        // Task text
        const span = document.createElement("span");
        span.textContent = task.text;

        // Completed task styling
        if (task.done) {
            span.classList.add("completed");
            completed++;
        } else {
            pending++;
        }

        // Click task text to delete
        span.style.cursor = "pointer";
        span.title = "Click to delete task";

        span.addEventListener("click", function() {

            const confirmDelete = confirm(
                "Do you want to delete this task?"
            );

            if (confirmDelete) {
                tasks.splice(index, 1);
                saveTasks();
            }

        });

        // Checkbox functionality
        checkbox.addEventListener("change", function() {

            tasks[index].done = checkbox.checked;
            saveTasks();

        });

        leftDiv.appendChild(checkbox);
        leftDiv.appendChild(span);

        li.appendChild(leftDiv);

        taskList.appendChild(li);

    });

    // Update task counters
    taskCount.textContent = pending + " tasks left";
    completedCount.textContent = completed + " completed";

    // Empty list message
    emptyMessage.style.display =
        tasks.length === 0 ? "block" : "none";
}

// Add new task
function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: taskText,
        done: false
    });

    taskInput.value = "";

    saveTasks();

}

// Add task using button
addBtn.addEventListener("click", addTask);

// Add task using Enter key
taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});

// Display saved tasks when page loads
displayTasks();
