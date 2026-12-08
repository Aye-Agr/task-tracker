// 1. Select HTML elements
import { saveTasks, loadTasks } from "./storage.js";
const taskForm = document.querySelector("#task-form");
const taskTitle = document.querySelector("#task-title");
const taskDescription = document.querySelector("#task-description");
const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");
const formMessage = document.querySelector("#form-message");
const searchInput = document.querySelector("#search-input");
const statusFilter = document.querySelector("#status-filter");

// 2. Application state

const tasks = loadTasks();

// 3. Display tasks

function renderTasks() {

    taskList.replaceChildren();

    const searchTerm = searchInput.value.trim().toLowerCase();

    const selectedStatus = statusFilter.value;

    const filteredTasks = tasks.filter(function (task) {

        const matchesSearch = task.title
            .toLowerCase()
            .includes(searchTerm);

        const matchesStatus =
            selectedStatus === "all" ||
            task.status === selectedStatus;

        return matchesSearch && matchesStatus;
    });

    taskCount.textContent =
        `Showing ${filteredTasks.length} of ${tasks.length} tasks`;

    if (filteredTasks.length === 0) {

        const emptyMessage = document.createElement("li");

        emptyMessage.textContent =
            "No matching tasks found.";

        emptyMessage.classList.add("empty-message");

        taskList.appendChild(emptyMessage);

        return;
    }

    filteredTasks.forEach(function (task) {

        // Keep your existing task-rendering code here:
        // title, description, status button,
        // edit button, delete button.

    });

    tasks.forEach(function (task) {

        const listItem = document.createElement("li");
        listItem.classList.add("task-item");

        const title = document.createElement("h3");
        title.textContent = task.title;

        listItem.appendChild(title);
        // Display task status
        const status = document.createElement("p");
        status.textContent = `Status: ${task.status}`;

        listItem.appendChild(status);
        // Create edit button
        const editButton = document.createElement("button");

        editButton.textContent = "Edit";

        editButton.addEventListener("click", function () {

            const newTitle = prompt("Enter the new task title:", task.title);

            if (newTitle === null) {
                return;
            }

            const updatedTitle = newTitle.trim();

            if (updatedTitle === "") {
                alert("Task title cannot be empty.");
                return;
            }

            const newDescription = prompt(
                "Enter the new description:",
                task.description
            );

            if (newDescription === null) {
                return;
            }

            // Update the existing task
            task.title = updatedTitle;
            task.description = newDescription.trim();
            task.updatedAt = new Date().toISOString();

            // Persist changes
            saveTasks(tasks);

            // Refresh interface
            renderTasks();
        });

        listItem.appendChild(editButton);
        // Create delete button
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function () {

            const confirmed = confirm(
                `Are you sure you want to delete "${task.title}"?`
            );

            if (!confirmed) {
                return;
            }

            // Remove the selected task
            const taskIndex = tasks.findIndex(function (item) {
                return item.id === task.id;
            });

            if (taskIndex === -1) {
                return;
            }

            tasks.splice(taskIndex, 1);

            // Save updated tasks
            saveTasks(tasks);

            // Refresh interface
            renderTasks();
        });

        listItem.appendChild(deleteButton);

        // Create completion button
        const statusButton = document.createElement("button");

        statusButton.textContent =
            task.status === "pending" ? "Complete" : "Reopen";

        statusButton.addEventListener("click", function () {

            if (task.status === "pending") {
                task.status = "completed";
            } else {
                task.status = "pending";
            }

            task.updatedAt = new Date().toISOString();

            saveTasks(tasks);

            renderTasks();
        });

        listItem.appendChild(statusButton);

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
    saveTasks(tasks);

    // Update the interface

    renderTasks();

    // Reset the form

    taskForm.reset();

    formMessage.textContent = "";

    taskTitle.focus();

});

// 5. Initial rendering
searchInput.addEventListener("input", renderTasks);

statusFilter.addEventListener("change", renderTasks);
renderTasks();