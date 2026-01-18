import React from 'react';
import classNames from 'classnames';
import { useTodoStore, type Todo } from '../store/useTodoStore';
import styles from './TodoItem.module.css';
import { FaTrash, FaCheck } from 'react-icons/fa';

interface TodoItemProps {
    todo: Todo;
}

export const TodoItem: React.FC<TodoItemProps> = ({ todo }) => {
    const toggleTodo = useTodoStore((state) => state.toggleTodo);
    const removeTodo = useTodoStore((state) => state.removeTodo);

    return (
        <div
            className={classNames(styles.item, {
                [styles.completed]: todo.completed,
            })}
            onClick={() => toggleTodo(todo.id)}
        >
            <div className={styles.checkbox}>
                <FaCheck className={styles.checkIcon} />
            </div>

            <span className={styles.content}>{todo.content}</span>

            <div className={styles.actions} onClick={(e) => e.stopPropagation()}>
                <button
                    className={styles.deleteBtn}
                    onClick={() => removeTodo(todo.id)}
                    aria-label="Delete todo"
                >
                    <FaTrash />
                </button>
            </div>
        </div>
    );
};
