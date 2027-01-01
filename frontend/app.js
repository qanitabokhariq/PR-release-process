let tasks = [];
let filter = 'all';

const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const list = document.querySelector('#task-list');
const count = document.querySelector('#count');
const emptyText = document.querySelector('#empty');
const errorText = document.querySelector('#error');
const filters = document.querySelectorAll('[data-filter]');

const matches = {
  all: () => true,
  active: (task) => !task.done,
  done: (task) => task.done,
};

// Send an optional change to the API, then reload the list from the server.
async function update(path, options) {
  try {
    if (options) {
      const res = await fetch(`/api/tasks${path}`, options);
      if (!res.ok) throw new Error((await res.json()).error);
    }
    const res = await fetch('/api/tasks');
    if (!res.ok) throw new Error('Could not load tasks');
    tasks = await res.json();
    errorText.textContent = '';
    render();
    return true;
  } catch (error) {
    render();
    errorText.textContent = error.message;
    return false;
  }
}

function render() {
  list.replaceChildren(
    ...tasks.filter(matches[filter]).map((task) => {
      const item = document.createElement('li');
      const label = document.createElement('label');
      const checkbox = document.createElement('input');
      const title = document.createElement('span');
      const remove = document.createElement('button');

      checkbox.type = 'checkbox';
      checkbox.checked = task.done;
      checkbox.addEventListener('change', () => update(`/${task.id}`, { method: 'PATCH' }));

      title.textContent = task.title;
      title.className = task.done ? 'done' : '';

      remove.textContent = 'Delete';
      remove.setAttribute('aria-label', `Delete ${task.title}`);
      remove.addEventListener('click', () => update(`/${task.id}`, { method: 'DELETE' }));

      label.append(checkbox, title);
      item.append(label, remove);
      return item;
    }),
  );
  emptyText.hidden = list.children.length > 0;
  count.textContent = `${tasks.filter(matches.active).length} remaining`;
  filters.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === filter)));
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!input.value.trim()) return;
  const body = JSON.stringify({ title: input.value });
  if (await update('', { method: 'POST', body })) input.value = '';
});

filters.forEach((button) =>
  button.addEventListener('click', () => {
    filter = button.dataset.filter;
    render();
  }),
);

update();
