document.addEventListener('DOMContentLoaded', function() {
    const taskInput = document.getElementById('task-input');
    const addTaskBtn = document.getElementById('add-task');
    const taskList = document.getElementById('task-list');

    // Load tasks from localStorage
    loadTasks();

    // Add task event
    addTaskBtn.addEventListener('click', function() {
        const taskText = taskInput.value.trim();
        const reminder = document.getElementById('reminder-input').value;
        if (taskText) {
            addTask(taskText, reminder);
            taskInput.value = '';
            document.getElementById('reminder-input').value = '';
            saveTasks();
        }
    });

    // Add task on Enter key
    taskInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTaskBtn.click();
        }
    });

    // Add task to list
    function addTask(text, reminder) {
        const li = document.createElement('li');
        li.innerHTML = `
            <span class="task-text">${text}</span>
            <span class="reminder">${reminder}</span>
            <button class="delete-btn">Delete</button>
        `;

        // Toggle complete
        li.addEventListener('click', function(e) {
            if (e.target.classList.contains('task-text')) {
                li.classList.toggle('completed');
                saveTasks();
            }
        });

        // Delete task
        li.querySelector('.delete-btn').addEventListener('click', function(e) {
            e.stopPropagation();
            li.remove();
            saveTasks();
        });

        taskList.appendChild(li);
    }

    // Save tasks to localStorage
    function saveTasks() {
        const tasks = [];
        taskList.querySelectorAll('li').forEach(li => {
            tasks.push({
                text: li.querySelector('.task-text').textContent,
                reminder: li.querySelector('.reminder').textContent,
                completed: li.classList.contains('completed')
            });
        });
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    // Load tasks from localStorage
    function loadTasks() {
        const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        tasks.forEach(task => {
            addTask(task.text, task.reminder);
            if (task.completed) {
                const lastLi = taskList.lastElementChild;
                lastLi.classList.add('completed');
            }
        });
    }
});
