export function addTodo(list, title, dueDate) {
  if (!title || !title.trim()) throw new Error('Title is required');
  if (dueDate !== undefined) {
    if (typeof dueDate !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(dueDate)) {
      throw new Error('Invalid due date');
    }
    const date = new Date(`${dueDate}T00:00:00.000Z`);
    if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== dueDate) {
      throw new Error('Invalid due date');
    }
  }
  return [...list, {
    id: list.length + 1,
    title: title.trim(),
    done: false,
    ...(dueDate === undefined ? {} : { dueDate }),
  }];
}

export function completeTodo(list, id) {
  return list.map(t => (t.id === id ? { ...t, done: true } : t));
}

export function overdue(list, today) {
  return list.filter(t => !t.done && t.dueDate !== undefined && t.dueDate < today);
}
