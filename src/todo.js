export function addTodo(list, title) {
  if (!title || !title.trim()) throw new Error('Title is required');
  return [...list, { id: list.length + 1, title: title.trim(), done: false }];
}

export function completeTodo(list, id) {
  return list.map(t => (t.id === id ? { ...t, done: true } : t));
}
