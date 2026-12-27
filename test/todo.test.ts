import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addTodo, completeTodo } from '../src/todo.js';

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
