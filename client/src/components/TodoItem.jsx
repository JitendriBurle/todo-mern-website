import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { updateTodo, deleteTodo } from '../store/todoSlice';
import { CheckCircle, Circle, Trash2, Edit3, Calendar, Tag, ChevronRight, ChevronDown } from 'lucide-react';
import { format } from 'date-fns';

const TodoItem = ({ todo }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  
  const dispatch = useDispatch();

  const handleToggleComplete = () => {
    dispatch(updateTodo({ id: todo._id, todoData: { completed: !todo.completed } }));
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      dispatch(deleteTodo(todo._id));
    }
  };

  const handleUpdateTitle = (e) => {
    e.preventDefault();
    dispatch(updateTodo({ id: todo._id, todoData: { title: editTitle } }));
    setIsEditing(false);
  };

  const priorityColor = {
    low: '#22c55e',
    medium: '#eab308',
    high: '#ef4444'
  }[todo.priority];

  return (
    <div className={`todo-item-card card ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-item-main">
        <button className="status-btn" onClick={handleToggleComplete}>
          {todo.completed ? <CheckCircle className="text-success" /> : <Circle />}
        </button>
        
        <div className="todo-content">
          {isEditing ? (
            <form onSubmit={handleUpdateTitle}>
              <input 
                autoFocus
                className="edit-input"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                onBlur={() => setIsEditing(false)}
              />
            </form>
          ) : (
            <h3 className={todo.completed ? 'strikethrough' : ''} onClick={() => setIsExpanded(!isExpanded)}>
              {todo.title}
            </h3>
          )}
          
          <div className="todo-meta">
            <span className="priority-badge" style={{ backgroundColor: `${priorityColor}20`, color: priorityColor }}>
              {todo.priority}
            </span>
            {todo.category && (
              <span className="meta-item">
                <Tag size={14} />
                {todo.category}
              </span>
            )}
            {todo.dueDate && (
              <span className="meta-item">
                <Calendar size={14} />
                {format(new Date(todo.dueDate), 'MMM dd')}
              </span>
            )}
          </div>
        </div>

        <div className="todo-actions">
          <button className="icon-btn" onClick={() => setIsEditing(!isEditing)}>
            <Edit3 size={18} />
          </button>
          <button className="icon-btn text-danger" onClick={handleDelete}>
            <Trash2 size={18} />
          </button>
          <button className="icon-btn" onClick={() => setIsExpanded(!isExpanded)}>
            {isExpanded ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
          </button>
        </div>
      </div>

      {isExpanded && todo.description && (
        <div className="todo-description animate-fade-in">
          <p>{todo.description}</p>
        </div>
      )}
    </div>
  );
};

export default TodoItem;
