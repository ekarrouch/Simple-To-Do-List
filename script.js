        document.addEventListener('DOMContentLoaded', function() {
            const taskInput = document.getElementById('task-input');
            const addBtn = document.getElementById('add-btn');
            const tasksContainer = document.getElementById('tasks-container');
            const totalTasksSpan = document.getElementById('total-tasks');
            const completedTasksSpan = document.getElementById('completed-tasks');
            
            let tasks = [];
            let taskId = 0;
            
            // Focus on input field when page loads
            taskInput.focus();
            
            // Add task when Add button is clicked
            addBtn.addEventListener('click', addTask);
            
            // Add task when Enter key is pressed
            taskInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    addTask();
                }
            });
            
            function addTask() {
                const taskText = taskInput.value.trim();
                
                if (taskText === '') {
                    alert('Please enter a task!');
                    return;
                }
                
                // Create new task object
                const task = {
                    id: taskId++,
                    text: taskText,
                    completed: false
                };
                
                tasks.push(task);
                taskInput.value = '';
                renderTasks();
            }
            
            function deleteTask(id) {
                tasks = tasks.filter(task => task.id !== id);
                renderTasks();
            }
            
            function toggleComplete(id) {
                tasks = tasks.map(task => {
                    if (task.id === id) {
                        task.completed = !task.completed;
                    }
                    return task;
                });
                
                updateTaskCounters();
            }
            
            function updateTaskCounters() {
                const totalTasks = tasks.length;
                const completedTasks = tasks.filter(task => task.completed).length;
                
                totalTasksSpan.textContent = `Total: ${totalTasks} task${totalTasks !== 1 ? 's' : ''}`;
                completedTasksSpan.textContent = `Completed: ${completedTasks}`;
            }
            
            function renderTasks() {
                if (tasks.length === 0) {
                    tasksContainer.innerHTML = `
                        <div class="empty-state">
                            <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' width='100' height='100'><path fill='%23888888' d='M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-4.86 8.86l-3 3.87L9 13.14L6 17h12l-3.86-5.14z'/></svg>" alt="No tasks">
                            <p>No tasks yet. Add a task to get started!</p>
                        </div>
                    `;
                    updateTaskCounters();
                    return;
                }
                
                tasksContainer.innerHTML = '';
                
                tasks.forEach(task => {
                    const taskElement = document.createElement('div');
                    taskElement.className = 'task-item';
                    taskElement.innerHTML = `
                        <span class="task-text ${task.completed ? 'completed' : ''}">${task.text}</span>
                        <button class="delete-btn">Delete</button>
                    `;
                    
                    // Add click event to toggle completion
                    taskElement.querySelector('.task-text').addEventListener('click', () => {
                        toggleComplete(task.id);
                        renderTasks();
                    });
                    
                    // Add click event to delete button
                    taskElement.querySelector('.delete-btn').addEventListener('click', (e) => {
                        e.stopPropagation();
                        deleteTask(task.id);
                    });
                    
                    tasksContainer.appendChild(taskElement);
                });
                
                updateTaskCounters();
            }
            
            // Initialize task counters
            updateTaskCounters();
        });