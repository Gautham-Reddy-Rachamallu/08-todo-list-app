const STORAGE_KEY = 'todo-tasks';
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function render() {
  const list = document.getElementById('taskList');
  list.innerHTML = '';
  tasks.forEach((task, i) => {
    const li = document.createElement('li');
    if (task.done) li.classList.add('done');
    const span = document.createElement('span');
    span.textContent = task.text;
    span.onclick = () => { tasks[i].done = !tasks[i].done; save(); render(); };
    const del = document.createElement('button');
    del.textContent = '✕';
    del.onclick = () => { tasks.splice(i, 1); save(); render(); };
    li.append(span, del);
    list.appendChild(li);
  });
}

function addTask() {
  const input = document.getElementById('taskInput');
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ text, done: false });
  input.value = '';
  save();
  render();
}

document.getElementById('taskInput').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});

render();
