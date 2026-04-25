import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createTodo } from '../store/todoSlice';

const AddTodoForm = ({ onCancel }) => {
  const [todoData, setTodoData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    category: 'general',
    dueDate: '',
  });

  const dispatch = useDispatch();

  const onSubmit = (e) => {
    e.preventDefault();
    dispatch(createTodo(todoData));
    onCancel(); // Close the form
  };

  const onChange = (e) => {
    setTodoData({ ...todoData, [e.target.name]: e.target.value });
  };

  return (
    <div className="card add-todo-card animate-fade-in">
      <form onSubmit={onSubmit}>
        <div className="form-grid">
          <div className="form-group span-2">
            <input
              type="text"
              name="title"
              className="form-control"
              placeholder="What needs to be done?"
              value={todoData.title}
              onChange={onChange}
              required
            />
          </div>
          <div className="form-group span-2">
            <textarea
              name="description"
              className="form-control"
              placeholder="Add a description (optional)"
              value={todoData.description}
              onChange={onChange}
            />
          </div>
          <div className="form-group">
            <label>Priority</label>
            <select name="priority" className="form-control" value={todoData.priority} onChange={onChange}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <div className="form-group">
            <label>Category</label>
            <input
              type="text"
              name="category"
              className="form-control"
              placeholder="e.g. Work, Personal"
              value={todoData.category}
              onChange={onChange}
            />
          </div>
          <div className="form-group">
            <label>Due Date</label>
            <input
              type="date"
              name="dueDate"
              className="form-control"
              value={todoData.dueDate}
              onChange={onChange}
            />
          </div>
        </div>
        <div className="form-actions">
          <button type="button" className="btn btn-outline" onClick={onCancel}>Cancel</button>
          <button type="submit" className="btn btn-primary">Create Task</button>
        </div>
      </form>
    </div>
  );
};

export default AddTodoForm;
