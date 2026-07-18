// ==============================================
// ACADEMIC PLANNER - Task Management Logic
// ==============================================

// Array that holds all tasks. Each task is an object with:
// id (unique number), text (string), completed (boolean)
let tasks = [];

// Grab references to the HTML elements we need to work with
const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const totalCount = document.getElementById('totalCount');
const completedCount = document.getElementById('completedCount');

// Handle form submission (Add Task button / pressing Enter)
taskForm.addEventListener('submit', function (event) {
  event.preventDefault(); // stops the page from refreshing

  const taskText = taskInput.value.trim();

  if (taskText === '') {
    return; // ignore empty submissions
  }

  // Create a new task object and add it to the array
  const newTask = {
    id: Date.now(), // unique id based on current timestamp
    text: taskText,
    completed: false
  };

  tasks.push(newTask);

  taskInput.value = ''; // clear the input field
  renderTasks(); // re-draw the task list on screen
});

// Toggle a task's completed state on/off
function toggleComplete(id) {
  tasks = tasks.map(function (task) {
    if (task.id === id) {
      return { ...task, completed: !task.completed };
    }
    return task;
  });
  renderTasks();
}

// Remove a task from the array entirely
function deleteTask(id) {
  tasks = tasks.filter(function (task) {
    return task.id !== id;
  });
  renderTasks();
}

// Rebuilds the entire visible task list based on the current tasks array
function renderTasks() {
  taskList.innerHTML = ''; // clear current list before re-drawing

  if (tasks.length === 0) {
    taskList.innerHTML = '<p class="empty-message">No tasks yet. Add one above to get started.</p>';
  }

  tasks.forEach(function (task) {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.completed ? ' completed' : '');

    li.innerHTML = `
      <span class="task-text">${task.text}</span>
      <div class="task-actions">
        <button class="complete-btn">${task.completed ? 'Undo' : 'Complete'}</button>
        <button class="delete-btn">Delete</button>
      </div>
    `;

    // Attach click events to the buttons just created
    const completeBtn = li.querySelector('.complete-btn');
    const deleteBtn = li.querySelector('.delete-btn');

    completeBtn.addEventListener('click', function () {
      toggleComplete(task.id);
    });

    deleteBtn.addEventListener('click', function () {
      deleteTask(task.id);
    });

    taskList.appendChild(li);
  });

  updateSummary();
}

// Updates the "X tasks / Y completed" counter text
function updateSummary() {
  const total = tasks.length;
  const completed = tasks.filter(function (task) {
    return task.completed;
  }).length;

  totalCount.textContent = total + (total === 1 ? ' task' : ' tasks');
  completedCount.textContent = completed + ' completed';
}

// Initial render on page load (shows the "no tasks yet" message)
renderTasks();