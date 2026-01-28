document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.getElementById('todo-input');
    const addBtn = document.getElementById('add-btn');
    const todoList = document.getElementById('todo-list');

    // --- Core Functions ---

    /**
     * Fetch all tasks from the backend and display them
     */
    async function fetchTasks() {
        try {
            const response = await fetch('/api/tasks');
            const tasks = await response.json();

            todoList.innerHTML = ''; // Clear current list
            tasks.forEach(task => renderTask(task));
        } catch (error) {
            console.error('Error fetching tasks:', error);
        }
    }

    /**
     * Create a task element and add it to the DOM
     */
    function renderTask(task) {
        const li = document.createElement('li');
        li.className = `todo-item ${task.completed ? 'completed' : ''}`;
        li.dataset.id = task.id;

        li.innerHTML = `
            <span class="todo-text">${task.title}</span>
            <button class="delete-btn">Delete</button>
        `;

        // Toggle completion on text click
        li.querySelector('.todo-text').addEventListener('click', () => toggleTask(task.id, !task.completed));

        // Delete task on button click
        li.querySelector('.delete-btn').addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent trigger toggle
            deleteTask(task.id);
        });

        todoList.appendChild(li);
    }

    /**
     * Add a new task via API
     */
    async function addTask() {
        const title = todoInput.value.trim();
        if (!title) return;

        try {
            const response = await fetch('/api/tasks', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title: title })
            });

            if (response.ok) {
                todoInput.value = ''; // Clear input
                fetchTasks(); // Refresh list
            }
        } catch (error) {
            console.error('Error adding task:', error);
        }
    }

    /**
     * Update task status via API
     */
    async function toggleTask(id, completed) {
        try {
            const response = await fetch(`/api/tasks/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ completed: completed ? 1 : 0 })
            });

            if (response.ok) {
                fetchTasks(); // Refresh list
            }
        } catch (error) {
            console.error('Error toggling task:', error);
        }
    }

    /**
     * Delete task via API
     */
    async function deleteTask(id) {
        if (!confirm('Are you sure you want to delete this task?')) return;

        try {
            const response = await fetch(`/api/tasks/${id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                fetchTasks(); // Refresh list
            }
        } catch (error) {
            console.error('Error deleting task:', error);
        }
    }

    // --- Event Listeners ---

    addBtn.addEventListener('click', addTask);

    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    // Initial load
    fetchTasks();
});
