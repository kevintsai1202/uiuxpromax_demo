import { describe, it, expect, beforeEach } from 'vitest';
import { useTodoStore } from './useTodoStore';

// Mock crypto.randomUUID if needed
if (!globalThis.crypto) {
    Object.defineProperty(globalThis, 'crypto', {
        value: {
            randomUUID: () => 'test-uuid-' + Math.random()
        }
    });
}

describe('useTodoStore', () => {
    beforeEach(() => {
        useTodoStore.setState({ todos: [], filter: 'all' });
    });

    it('should add a todo', () => {
        const { addTodo } = useTodoStore.getState();
        addTodo('Buy milk');

        const { todos } = useTodoStore.getState();
        expect(todos).toHaveLength(1);
        expect(todos[0].content).toBe('Buy milk');
        expect(todos[0].completed).toBe(false);
    });

    it('should toggle a todo', () => {
        const { addTodo } = useTodoStore.getState();
        addTodo('Buy milk');
        const { todos: todosBefore } = useTodoStore.getState();
        const id = todosBefore[0].id;

        const { toggleTodo } = useTodoStore.getState();
        toggleTodo(id);

        const { todos: todosAfter } = useTodoStore.getState();
        expect(todosAfter[0].completed).toBe(true);
    });

    it('should remove a todo', () => {
        const { addTodo } = useTodoStore.getState();
        addTodo('Buy milk');
        const { todos: todosBefore } = useTodoStore.getState();
        const id = todosBefore[0].id;

        const { removeTodo } = useTodoStore.getState();
        removeTodo(id);

        const { todos: todosAfter } = useTodoStore.getState();
        expect(todosAfter).toHaveLength(0);
    });
});
