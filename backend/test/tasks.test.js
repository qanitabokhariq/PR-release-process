import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addTask, toggleTask, removeTask, filterTasks, countRemaining } from '../tasks.js';

const sample = [
  { id: '1', title: 'Design', done: false },
  { id: '2', title: 'Build', done: true },
];

test('addTask adds a trimmed, unfinished task', () => {
  assert.deepEqual(addTask([], '  Write docs ', 'x'), [{ id: 'x', title: 'Write docs', done: false }]);
});

test('addTask rejects an empty title', () => {
  assert.throws(() => addTask([], '   '), /title is required/);
});

test('addTask allows 100 characters and rejects 101', () => {
  assert.equal(addTask([], 'a'.repeat(100)).length, 1);
  assert.throws(() => addTask([], 'a'.repeat(101)), /100 characters or fewer/);
});

test('addTask does not change the original list', () => {
  const original = [];
  addTask(original, 'Test');
  assert.equal(original.length, 0);
});

test('toggleTask flips only the matching task', () => {
  assert.deepEqual(toggleTask(sample, '1').map((t) => t.done), [true, true]);
});

test('removeTask removes only the matching task', () => {
  assert.deepEqual(removeTask(sample, '1').map((t) => t.id), ['2']);
});

test('filterTasks returns all, active or done tasks', () => {
  assert.equal(filterTasks(sample, 'all').length, 2);
  assert.deepEqual(filterTasks(sample, 'active').map((t) => t.id), ['1']);
  assert.deepEqual(filterTasks(sample, 'done').map((t) => t.id), ['2']);
});

test('countRemaining counts unfinished tasks', () => {
  assert.equal(countRemaining(sample), 1);
});
