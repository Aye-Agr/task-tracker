// Data persistence functions will be implemented here.
const STORAGE_KEY = "personal-task-tracker";

// Save tasks to LocalStorage
export function saveTasks(tasks) {

    const data = JSON.stringify(tasks);

    localStorage.setItem(STORAGE_KEY, data);
}

// Load tasks from LocalStorage
export function loadTasks() {

    const data = localStorage.getItem(STORAGE_KEY);

    if (data === null) {
        return [];
    }

    return JSON.parse(data);
}