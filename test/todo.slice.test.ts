import { describe, it, expect } from 'vitest';
import reducer, {
  add,
  remove,
  edit,
  complete,
  clearCompleted,
} from '@/shared/redux/slices/todos';

describe('todos slice', () => {
  it('добавляет задачу', () => {
    const initialState = { items: [] };
    const newTodo = { id: '1', title: 'milk', complete: false, category: 2, description: '' };

    const state = reducer(initialState, add(newTodo));

    expect(state.items).toHaveLength(1);
    expect(state.items[0].title).toBe('milk');
  });

  it('удаляет задачу по id', () => {
    const initialState = { items: [
      { id: '1', title: 'task1', complete: false, category: 1, description: '' },
      { id: '2', title: 'task2', complete: false, category: 1, description: '' },
    ]};

    const state = reducer(initialState, remove({ id: '1', title: '', complete: false, category: 1, description: '' }));

    expect(state.items).toHaveLength(1);
    expect(state.items[0].id).toBe('2');
  });

  it('редактирует задачу', () => {
    const initialState = { items: [
      { id: '1', title: 'old title', complete: false, category: 2, description: 'desc' }
    ]};

    const updated = { id: '1', title: 'new title', complete: true, category: 3, description: 'new desc' };
    const state = reducer(initialState, edit(updated));

    expect(state.items[0].title).toBe('new title');
    expect(state.items[0].complete).toBe(true);
    expect(state.items[0].category).toBe(3);
  });

  it('переключает complete', () => {
    const initialState = { items: [
      { id: '1', title: 'task', complete: false, category: 1, description: '' }
    ]};

    const state = reducer(initialState, complete({ id: '1', title: '', complete: false, category: 1, description: '' }));

    expect(state.items[0].complete).toBe(true);
  });

  it('очищает выполненные задачи', () => {
    const initialState = { items: [
      { id: '1', title: 'done', complete: true, category: 1, description: '' },
      { id: '2', title: 'not done', complete: false, category: 2, description: '' }
    ]};

    const state = reducer(initialState, clearCompleted());

    expect(state.items).toHaveLength(1);
    expect(state.items[0].id).toBe('2');
  });
});
