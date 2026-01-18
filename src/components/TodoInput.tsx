import React, { useState } from 'react';
import { useTodoStore } from '../store/useTodoStore';
import styles from './TodoInput.module.css';
import { FaPlus } from 'react-icons/fa';

export const TodoInput: React.FC = () => {
    const [content, setContent] = useState('');
    const addTodo = useTodoStore((state) => state.addTodo);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (content.trim()) {
            addTodo(content.trim());
            setContent('');
        }
    };

    return (
        <div className={styles.container}>
            <form onSubmit={handleSubmit} className={styles.inputWrapper}>
                <input
                    type="text"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="輸入待辦任務..."
                    className={styles.input}
                />
                <button type="submit" className={styles.addButton}>
                    <FaPlus /> 新增
                </button>
            </form>
        </div>
    );
};
