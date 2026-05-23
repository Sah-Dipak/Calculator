let taskList = document.getElementById("taskList");

function addTask(){

    let taskInput = document.getElementById("taskInput");

    let task = taskInput.value;

    if(task === ""){
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        ${task}
        <button class="delete-btn" onclick="deleteTask(this)">
            Delete
        </button>
    `;

    taskList.appendChild(li);

    taskInput.value = "";
}

function deleteTask(button){
    button.parentElement.remove();
}