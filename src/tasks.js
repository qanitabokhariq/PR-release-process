// Pure task logic: no DOM access, so it is easy to test.

export function addTask(tasks, title, id = crypto.randomUUID()) {
  const trimmed = title.trim();
  if (!trimmed) throw new Error('Task title is required');
  return [...tasks, { id, title: trimmed, done: false }];
}

export function toggleTask(tasks, id) {
  return tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
}

export function removeTask(tasks, id) {
  return tasks.filter((t) => t.id !== id);
}

export function filterTasks(tasks, filter) {
  if (filter === 'active') return tasks.filter((t) => !t.done);
  if (filter === 'done') return tasks.filter((t) => t.done);
  return tasks;
}

export function countRemaining(tasks) {
  return tasks.filter((t) => !t.done).length;
}
