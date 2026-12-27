import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addTodo, completeTodo, overdue } from '../src/todo.js';

test('adds a todo', () => {
  assert.equal(addTodo([], 'Write lab').length, 1);
});

test('rejects an empty title', () => {
  assert.throws(() => addTodo([], '  '));
});

test('completes a todo', () => {
  const list = completeTodo(addTodo([], 'x'), 1);
  assert.equal(list[0].done, true);
});

test('preserves the todo shape when no due date is supplied', () => {
  assert.deepEqual(addTodo([], ' x '), [{ id: 1, title: 'x', done: false }]);
});

test('adds a todo with a valid due date', () => {
  assert.deepEqual(addTodo([], ' x ', '2024-02-29'), [
    { id: 1, title: 'x', done: false, dueDate: '2024-02-29' },
  ]);
});

test('rejects invalid due dates', () => {
  for (const dueDate of [null, '', '2024-2-29', '2024-02-30', '2023-02-29', '2024-13-01', '2024-01-01T00:00:00Z', 20240101]) {
    assert.throws(() => addTodo([], 'x', dueDate), { message: 'Invalid due date' });
  }
});

test('returns only unfinished todos due before today', () => {
  let list = addTodo([], 'overdue', '2024-02-28');
  list = addTodo(list, 'due today', '2024-02-29');
  list = addTodo(list, 'future', '2024-03-01');
  list = addTodo(list, 'no date');
  list = addTodo(list, 'completed', '2024-02-27');
  list = completeTodo(list, 5);

  assert.deepEqual(overdue(list, '2024-02-29'), [list[0]]);
  assert.equal(list.length, 5);
  assert.equal(list[4].dueDate, '2024-02-27');
});
