import { create } from 'zustand';

export interface Todo {
    id: string;
    content: string;
    completed: boolean;
    createdAt: number;
}

export type FilterType = 'all' | 'active' | 'completed';

interface TodoState {
    todos: Todo[];
    filter: FilterType;
    addTodo: (content: string) => void;
    toggleTodo: (id: string) => void;
    removeTodo: (id: string) => void;
    setFilter: (filter: FilterType) => void;
}

export const useTodoStore = create<TodoState>((set) => ({
    todos: [],
    filter: 'all',
    addTodo: (content: string) =>
        set((state) => ({
            todos: [
                ...state.todos,
                {
                    id: crypto.randomUUID(),
                    content,
                    completed: false,
                    createdAt: Date.now(),
                },
            ],
        })),
    toggleTodo: (id: string) =>
        set((state) => ({
            todos: state.todos.map((todo) =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            ),
        })),
    removeTodo: (id: string) =>
        set((state) => ({
            todos: state.todos.filter((todo) => todo.id !== id),
        })),
    setFilter: (filter: FilterType) => set({ filter }),
}));
