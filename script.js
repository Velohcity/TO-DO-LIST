// const taskField = document.getElementById("task");
// const addTaskBtn = document.getElementById("add-task-btn");
// const taskList = document.getElementById("task-list");
//  function addTask()

// addTaskBtn.addEventListener("click", () => {
//     console.log("button clicked");
// });

// taskField.addEventListener("change", (e) => console.log(taskField.value));


const taskField = document.getElementById("task");
const addTaskBtn = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");


let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
function saveToLocalStorage() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


 function addTask() {

    let task = taskField.value.trim();
    if (task !== "") {
    tasks.push(task);
    saveToLocalStorage();
    taskField.value = "";
    displayTasks();
}

 }
 function displayTasks() {
    taskList.innerHTML = "";
    for (let i = 0; i < tasks.length; i++) {
        const li = document.createElement("li");
        li.textContent = tasks[i];
        taskList.appendChild(li);
        const removeBtn = document.createElement("button");
        removeBtn.textContent = "DELETE";
        li.appendChild(removeBtn);
        removeBtn.addEventListener("click", () => {
    console.log(`Deleted ${tasks[i]}`);

    tasks.splice(i, 1);
    displayTasks();
}
);
    }
}
displayTasks()
addTaskBtn.addEventListener("click", addTask);