const addTaskBtn = document.getElementById("addTaskBtn");
const modal = document.querySelector(".modal");
const closeModal = document.getElementById("closeModal");
const taskForm = document.getElementById("taskForm");
const titleInput = document.getElementById("title");
const descriptionInput = document.getElementById("description");
const priorityInput = document.getElementById("priority");
const columns = document.querySelectorAll(".column");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editTaskId = null;
let draggedTaskId = null;

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

addTaskBtn.addEventListener("click", () => {
    modal.classList.remove("hidden");
});

closeModal.addEventListener("click", () => {
    modal.classList.add("hidden");
});
taskForm.addEventListener("submit", function (e) {

    e.preventDefault();

    if (editTaskId === null) {

        const task = {
            id: Date.now(),
            title: titleInput.value,
            description: descriptionInput.value,
            priority: priorityInput.value,
            status: "todo"
        };

        tasks.push(task);

    } else {

        const index = tasks.findIndex(task => task.id === editTaskId);

        tasks[index].title = titleInput.value;
        tasks[index].description = descriptionInput.value;
        tasks[index].priority = priorityInput.value;

        editTaskId = null;

    }

    renderTasks();

    saveTasks();

    taskForm.reset();

    modal.classList.add("hidden");

});
function renderTasks() {

    // Clear all columns
    document.querySelectorAll(".cards").forEach(container => {
        container.innerHTML = "";
    });

    tasks.forEach(task => {

        // Select the correct column based on task status
        const container = document.querySelector(
            `[data-status="${task.status}"] .cards`
        );

        // Card
        const card = document.createElement("div");
        card.classList.add("card");

        card.draggable = true;

        card.addEventListener("dragstart", function () {
            draggedTaskId = task.id;
        });

        // Title
        const title = document.createElement("h3");
        title.textContent = task.title;

        // Description
        const description = document.createElement("p");
        description.textContent = task.description;

        // Priority
        const priority = document.createElement("small");
        priority.textContent = task.priority;

        // Edit Button
        const editBtn = document.createElement("button");
        editBtn.textContent = "✏️";
        editBtn.classList.add("edit-btn");

        editBtn.addEventListener("click", function () {

            editTaskId = task.id;

            titleInput.value = task.title;
            descriptionInput.value = task.description;
            priorityInput.value = task.priority;

            modal.classList.remove("hidden");

        });

        // Delete Button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "🗑️";
        deleteBtn.classList.add("delete-btn");

        deleteBtn.addEventListener("click", function () {

            const index = tasks.findIndex(t => t.id === task.id);

            tasks.splice(index, 1);

            saveTasks();

            renderTasks();

        });

        // Append
        card.appendChild(title);
        card.appendChild(description);
        card.appendChild(priority);
        card.appendChild(editBtn);
        card.appendChild(deleteBtn);

        container.appendChild(card);

    });

}

columns.forEach(column => {

    column.addEventListener("dragover", function (e) {

        e.preventDefault();

    });
     column.addEventListener("drop", function(){

        const task = tasks.find(task => task.id === draggedTaskId);

        task.status = column.dataset.status;

        saveTasks();

        renderTasks();

    });
    
});
renderTasks();