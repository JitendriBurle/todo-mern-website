import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getTodos } from '../store/todoSlice';
import TodoItem from '../components/TodoItem';
import AddTodoForm from '../components/AddTodoForm';
import FiltersBar from '../components/FiltersBar';
import { Plus, LayoutGrid, Loader2 } from 'lucide-react';

const Home = () => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [filters, setFilters] = useState({
    search: '',
    completed: 'all',
    priority: '',
    sort: 'newest',
  });

  const dispatch = useDispatch();
  const { todos, isLoading, isError, message } = useSelector((state) => state.todos);

  useEffect(() => {
    const query = new URLSearchParams();
    if (filters.search) query.append('search', filters.search);
    if (filters.completed !== 'all') query.append('completed', filters.completed);
    if (filters.priority) query.append('priority', filters.priority);
    query.append('sort', filters.sort);

    dispatch(getTodos(query.toString()));
  }, [dispatch, filters]);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="home-page animate-fade-in">
      <header className="home-header">
        <div className="header-top">
          <h1>My Tasks</h1>
          <button className="btn btn-primary" onClick={() => setShowAddForm(!showAddForm)}>
            <Plus size={20} />
            <span>Add Task</span>
          </button>
        </div>

        {showAddForm && <AddTodoForm onCancel={() => setShowAddForm(false)} />}

        <FiltersBar filters={filters} onFilterChange={handleFilterChange} />
      </header>

      {isLoading ? (
        <div className="loading-state">
          <Loader2 className="animate-spin" size={48} />
          <p>Loading your tasks...</p>
        </div>
      ) : isError ? (
        <div className="error-state">
          <p>{message}</p>
        </div>
      ) : todos.length === 0 ? (
        <div className="empty-state card">
          <LayoutGrid size={64} />
          <h2>No tasks found</h2>
          <p>Try adjusting your filters or add a new task to get started!</p>
        </div>
      ) : (
        <div className="todo-list">
          {todos.map((todo) => (
            <TodoItem key={todo._id} todo={todo} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
