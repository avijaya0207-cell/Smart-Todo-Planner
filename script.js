let tasks = JSON.parse(localStorage.getItem("smartTasks")) || [];
let currentFilter = "All";
let editingId = null;

function saveTasks() {
localStorage.setItem("smartTasks", JSON.stringify(tasks));
}

function addTask() {
const input = document.getElementById("taskInput");
const priority = document.getElementById("priority").value;
const dueDate = document.getElementById("dueDate").value;

const title = input.value.trim();

if (!title) {
    alert("Please enter a task!");
    return;
}

if (editingId !== null) {
    const task = tasks.find(t => t.id === editingId);

    if (task) {
        task.title = title;
        task.priority = priority;
        task.dueDate = dueDate;
    }

    editingId = null;
    document.getElementById("formTitle").textContent = "➕ Add New Task";
    document.getElementById("addBtn").textContent = "Add Task";
    document.getElementById("cancelBtn").classList.add("hidden");

} else {
    tasks.push({
        id: Date.now(),
        title,
        priority,
        dueDate,
        completed: false
    });
}

saveTasks();
clearForm();
renderTasks();

}

function clearForm() {
document.getElementById("taskInput").value = "";
document.getElementById("priority").value = "Medium";
document.getElementById("dueDate").value = "";
}

function editTask(id) {
const task = tasks.find(t => t.id === id);

if (!task) return;

editingId = id;

document.getElementById("taskInput").value = task.title;
document.getElementById("priority").value = task.priority;
document.getElementById("dueDate").value = task.dueDate;

document.getElementById("formTitle").textContent = "✏️ Edit Task";
document.getElementById("addBtn").textContent = "Update Task";
document.getElementById("cancelBtn").classList.remove("hidden");

window.scrollTo({ top: 0, behavior: "smooth" });

}

function cancelEdit() {
editingId = null;
clearForm();

document.getElementById("formTitle").textContent = "➕ Add New Task";
document.getElementById("addBtn").textContent = "Add Task";
document.getElementById("cancelBtn").classList.add("hidden");

}

function deleteTask(id) {
if (!confirm("Are you sure you want to delete this task?")) return;

tasks = tasks.filter(t => t.id !== id);

if (editingId === id) cancelEdit();

saveTasks();
renderTasks();

}

function toggleComplete(id) {
const task = tasks.find(t => t.id === id);

if (task) {
    task.completed = !task.completed;
    saveTasks();
    renderTasks();
}

}

function setFilter(filter) {
currentFilter = filter;

document.querySelectorAll(".filters button").forEach(btn => {
    btn.classList.toggle("active", btn.textContent === filter);
});

renderTasks();

}

function renderTasks() {
const list = document.getElementById("taskList");
const search = document.getElementById("searchInput").value.toLowerCase();

list.innerHTML = "";

const filtered = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(search);

    const matchesFilter =
        currentFilter === "All" ||
        (currentFilter === "Pending" && !task.completed) ||
        (currentFilter === "Completed" && task.completed);

    return matchesSearch && matchesFilter;
});

filtered.forEach(task => {
    const item = document.createElement("div");

    item.className = "task-item" + (task.completed ? " completed" : "");

    const heading = document.createElement("h3");
    heading.textContent = task.title;

    const priority = document.createElement("span");
    priority.className = "priority " + task.priority;
    priority.textContent = task.priority + " Priority";

    const top = document.createElement("div");
    top.className = "task-top";
    top.append(heading, priority);

    const meta = document.createElement("p");
    meta.className = "task-meta";
    meta.textContent = task.dueDate
        ? "Due: " + new Date(task.dueDate).toLocaleString()
        : "No due date";

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const complete = document.createElement("button");
    complete.className = "complete-btn";
    complete.textContent = task.completed ? "Undo" : "Complete";
    complete.onclick = () => toggleComplete(task.id);

    const edit = document.createElement("button");
    edit.className = "edit-btn";
    edit.textContent = "Edit";
    edit.onclick = () => editTask(task.id);

    const del = document.createElement("button");
    del.className = "delete-btn";
    del.textContent = "Delete";
    del.onclick = () => deleteTask(task.id);

    actions.append(complete, edit, del);
    item.append(top, meta, actions);
    list.appendChild(item);
});

document.getElementById("emptyMessage").style.display =
    filtered.length === 0 ? "block" : "none";

document.getElementById("totalTasks").textContent = tasks.length;

document.getElementById("completedTasks").textContent =
    tasks.filter(t => t.completed).length;

document.getElementById("pendingTasks").textContent =
    tasks.filter(t => !t.completed).length;

}

function toggleTheme() {
document.body.classList.toggle("dark");

const isDark = document.body.classList.contains("dark");

document.getElementById("themeBtn").textContent =
    isDark ? "☀️" : "🌙";

localStorage.setItem("plannerTheme", isDark ? "dark" : "light");

}

if (localStorage.getItem("plannerTheme") === "dark") {
document.body.classList.add("dark");
document.getElementById("themeBtn").textContent = "☀️";
}

renderTasks();
