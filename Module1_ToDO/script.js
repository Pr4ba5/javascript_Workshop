const input = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function showTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.textContent = task.text;

        if (task.done) li.classList.add("completed");

        li.onclick = () => {
            task.done = !task.done;
            saveTasks();
        };

        const delBtn = document.createElement('button');
        delBtn.textContent = "Delete";
        delBtn.onclick = (e) => {
            e.stopPropagation(); // prevents toggle
            tasks.splice(index, 1);
            saveTasks();
        };

        li.appendChild(delBtn);
        taskList.appendChild(li);
    });
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    showTasks();
}

addBtn.onclick = () => {
    if (input.value === "") return;
    tasks.push({ text: input.value, done: false });
    input.value = "";
    saveTasks();
};

showTasks();
