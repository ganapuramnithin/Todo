const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const clearCompletedBtn = document.getElementById('clearCompleted');
const clearAllBtn = document.getElementById('clearAll');

function createTask(taskText) {
  const li = document.createElement('li');
  const span = document.createElement('span');
  span.textContent = taskText;
  span.addEventListener('click', () => {
    li.classList.toggle('completed');
    saveTasks();
  });

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '❌';
  deleteBtn.addEventListener('click', () => {
    li.remove();
    saveTasks();
  });

  li.appendChild(span);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);
}

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === '') return;
  createTask(taskText);
  taskInput.value = '';
  saveTasks();
}

function saveTasks() {
  const tasks = [];
  taskList.querySelectorAll('li').forEach((li) => {
    tasks.push({ text: li.querySelector('span').textContent, completed: li.classList.contains('completed') });
  });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
  const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
  savedTasks.forEach((task) => {
    createTask(task.text);
    if (task.completed) {
      taskList.lastChild.classList.add('completed');
    }
  });
}

addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask();
});

clearCompletedBtn.addEventListener('click', () => {
  document.querySelectorAll('li.completed').forEach((li) => li.remove());
  saveTasks();
});

clearAllBtn.addEventListener('click', () => {
  taskList.innerHTML = '';
  saveTasks();
});

loadTasks();