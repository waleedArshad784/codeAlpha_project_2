document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');

    // Function to add a new task
    addTaskBtn.addEventListener('click', () => {
        const taskText = taskInput.value.trim();
        if (taskText !== '') {
            createTaskElement(taskText);
            taskInput.value = ''; // Clear input field
        } else {
            alert('Please enter a task!');
        }
    });

    // Function to create a task list item
    function createTaskElement(text) {
        const listItem = document.createElement('li');
        listItem.innerHTML = `
            <span>${text}</span>
            <button class="delete-btn">Delete</button>
        `;

        // Toggle completed status on click
        listItem.querySelector('span').addEventListener('click', () => {
            listItem.classList.toggle('completed');
        });

        // Delete task on button click
        listItem.querySelector('.delete-btn').addEventListener('click', () => {
            listItem.remove();
        });

        taskList.appendChild(listItem);
    }
});