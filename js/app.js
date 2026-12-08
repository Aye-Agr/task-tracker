// 1. Select HTML elements

const taskForm = document.querySelector("#task-form");
const taskTitle = document.querySelector("#task-title");
const taskDescription = document.querySelector("#task-description");
const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");
const formMessage = document.querySelector("#form-message");

// 2. Application state

const tasks = [];

// 3. Display tasks

function renderTasks() {

    taskList.replaceChildren();

    taskCount.textContent = `Total tasks: ${tasks.length}`;

    if (tasks.length === 0) {

        const emptyMessage = document.createElement("li");

        emptyMessage.textContent = "No tasks yet. Create your first task.";
        emptyMessage.classList.add("empty-message");

        taskList.appendChild(emptyMessage);

        return;
    }

    tasks.forEach(function (task) {

        const listItem = document.createElement("li");
        listItem.classList.add("task-item");

        const title = document.createElement("h3");
        title.textContent = task.title;

        listItem.appendChild(title);

        if (task.description) {

            const description = document.createElement("p");

            description.textContent = task.description;

            listItem.appendChild(description);
        }

        taskList.appendChild(listItem);

    });
}

// 4. Handle form submission

taskForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const title = taskTitle.value.trim();
    const description = taskDescription.value.trim();

    // Validate input

    if (title === "") {

        formMessage.textContent = "Task title is required.";

        return;
    }

    // Create a task object

    const newTask = {
        id: crypto.randomUUID(),
        title: title,
        description: description,
        status: "pending",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    // Update application state

    tasks.push(newTask);

    // Update the interface

    renderTasks();

    // Reset the form

    taskForm.reset();

    formMessage.textContent = "";

    taskTitle.focus();

});

// 5. Initial rendering

renderTasks();