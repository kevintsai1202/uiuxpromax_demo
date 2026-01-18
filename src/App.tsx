import classNames from 'classnames';
import { useTodoStore, type FilterType } from './store/useTodoStore';
import { TodoInput } from './components/TodoInput';
import { TodoList } from './components/TodoList';
import './App.css';

function App() {
  const filter = useTodoStore((state) => state.filter);
  const setFilter = useTodoStore((state) => state.setFilter);

  const filters: { key: FilterType; label: string }[] = [
    { key: 'all', label: '全部' },
    { key: 'active', label: '進行中' },
    { key: 'completed', label: '已完成' },
  ];

  return (
    <div className="appContainer">
      <h1 className="title">Cyber<span>Todo</span></h1>

      <TodoInput />

      <div className="filters">
        {filters.map((f) => (
          <button
            key={f.key}
            className={classNames('filterBtn', { active: filter === f.key })}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <TodoList />
    </div>
  );
}

export default App;
