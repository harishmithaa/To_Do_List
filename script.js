function addTask() {
  const taskInput = document.getElementById('taskInput');
  const taskList = document.getElementById('taskList');
  const taskText = taskInput.value.trim();

  if (taskText === '') return;

  const li = document.createElement('li');
  li.className = 'task-item';

  li.innerHTML = `
    <span>${taskText}</span>
    <div class="task-buttons">
      <button class="complete" onclick="toggleComplete(this)">✔️</button>
      <button class="delete" onclick="deleteTask(this)">❌</button>
    </div>
  `;

  taskList.appendChild(li);
  taskInput.value = '';
}

function toggleComplete(btn) {
  const li = btn.closest('li');
  li.classList.toggle('completed');
}

function deleteTask(btn) {
  const li = btn.closest('li');
  li.remove();
}
