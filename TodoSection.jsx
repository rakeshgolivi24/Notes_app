import React, { useState } from 'react';
import { Trash2, CheckSquare, Square, Plus } from 'lucide-react';

const TodoSection = ({ todos, onAddTodo, onToggleTodo, onDeleteTodo }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAddTodo(text);
    setText('');
  };

  const pendingTodos = todos.filter(t => !t.completed);
  const completedTodos = todos.filter(t => t.completed);

  return (
    <div>
      <div className="card">
        <h2 className="card-title">
          <CheckSquare size={20} />
          Create New Task
        </h2>
        <form onSubmit={handleSubmit} className="todo-input-group">
          <input
            type="text"
            className="form-input"
            placeholder="What needs to be done?"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            <Plus size={18} />
            Add Task
          </button>
        </form>
      </div>

      <div className="card">
        <h2 className="card-title">Active Tasks ({pendingTodos.length})</h2>
        {pendingTodos.length === 0 ? (
          <p className="text-muted" style={{ padding: '8px 0' }}>No active tasks. You're all caught up!</p>
        ) : (
          <ul className="todo-list">
            {pendingTodos.map((todo) => (
              <li key={todo._id} className="todo-item">
                <div className="todo-item-left">
                  <button 
                    className="btn-icon" 
                    onClick={() => onToggleTodo(todo._id, true)}
                    style={{ padding: 0 }}
                  >
                    <Square size={20} style={{ color: 'var(--text-muted)' }} />
                  </button>
                  <span className="todo-text">{todo.text}</span>
                </div>
                <button 
                  className="btn-icon btn-icon-danger" 
                  onClick={() => onDeleteTodo(todo._id)}
                  title="Delete Task"
                >
                  <Trash2 size={16} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {completedTodos.length > 0 && (
        <div className="card">
          <h2 className="card-title">Completed Tasks ({completedTodos.length})</h2>
          <ul className="todo-list">
            {completedTodos.map((todo) => (
              <li key={todo._id} className="todo-item completed">
                <div className="todo-item-left">
                  <button 
                    className="btn-icon" 
                    onClick={() => onToggleTodo(todo._id, false)}
                    style={{ padding: 0 }}
                  >
                    <CheckSquare size={20} style={{ color: 'var(--success)' }} />
                  </button>
                  <span className="todo-text">{todo.text}</span>
                </div>
                <button 
                  className="btn-icon btn-icon-danger" 
                  onClick={() => onDeleteTodo(todo._id)}
                  title="Delete Task"
                >
                  <Trash2 size={16} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default TodoSection;
