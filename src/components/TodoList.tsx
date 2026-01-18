import React from 'react';
import { useTodoStore } from '../store/useTodoStore';
import { TodoItem } from './TodoItem';
import styles from './TodoList.module.css';

export const TodoList: React.FC = () => {
    const todos = useTodoStore((state) => state.todos);
    const filter = useTodoStore((state) => state.filter);

    const filteredTodos = todos.filter((todo) => {
        if (filter === 'active') return !todo.completed;
        if (filter === 'completed') return todo.completed;
        return true;
    });

    return (
        <div className={styles.list}>
            {filteredTodos.length > 0 ? (
                filteredTodos.map((todo) => (
                    <TodoItem key={todo.id} todo={todo} />
                ))
            ) : (
                <div className={styles.empty}>目前沒有任務 (No Tasks)</div>
            )}
        </div>
    );
};
