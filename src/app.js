import { addTask, toggleTask, removeTask, filterTasks, countRemaining } from './tasks.js';

let tasks = [];
let filter = 'all';

const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const list = document.querySelector('#task-list');
const count = document.querySelector('#count');
const filters = document.querySelectorAll('[data-filter]');

function render() {
  list.replaceChildren(
    ...filterTasks(tasks, filter).map((task) => {
      const item = document.createElement('li');
      const label = document.createElement('label');
      const checkbox = document.createElement('input');
      const title = document.createElement('span');
      const remove = document.createElement('button');

      checkbox.type = 'checkbox';
      checkbox.checked = task.done;
      checkbox.addEventListener('change', () => {
        tasks = toggleTask(tasks, task.id);
        render();
      });

      title.textContent = task.title;
      title.className = task.done ? 'done' : '';

      remove.textContent = 'Delete';
      remove.setAttribute('aria-label', `Delete ${task.title}`);
      remove.addEventListener('click', () => {
        tasks = removeTask(tasks, task.id);
        render();
      });

      label.append(checkbox, title);
      item.append(label, remove);
      return item;
    }),
  );
  count.textContent = `${countRemaining(tasks)} remaining`;
  filters.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === filter)));
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!input.value.trim()) return;
  tasks = addTask(tasks, input.value);
  input.value = '';
  render();
});

filters.forEach((button) =>
  button.addEventListener('click', () => {
    filter = button.dataset.filter;
    render();
  }),
);

render();
