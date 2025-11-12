import React, { useState } from 'react';

function TaskList({ tasks, deleteTask, editTask, toggleComplete }) {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [editPriority, setEditPriority] = useState('medium');

  const startEdit = (task) => {
    setEditingId(task.id);
    setEditText(task.text);
    setEditPriority(task.priority);
  };

  const saveEdit = () => {
    if (editText.trim()) {
      editTask(editingId, editText, editPriority);
      setEditingId(null);
      setEditText('');
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText('');
  };

  return (
    <div className="tasks-container">
      {tasks.map((task) => (
        <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
          <input
            type="checkbox"
            className="task-checkbox"
            checked={task.completed}
            onChange={() => toggleComplete(task.id)}
          />

          <div className="task-content">
            {editingId === task.id ? (
              <>
                <input
                  type="text"
                  className="task-input"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  autoFocus
                />
                <div className="priority-container" style={{ marginTop: '10px' }}>
                  <button
                    type="button"
                    className={`priority-btn high ${editPriority === 'high' ? 'active' : ''}`}
                    onClick={() => setEditPriority('high')}
                  >
                    High
                  </button>
                  <button
                    type="button"
                    className={`priority-btn medium ${editPriority === 'medium' ? 'active' : ''}`}
                    onClick={() => setEditPriority('medium')}
                  >
                    Medium
                  </button>
                  <button
                    type="button"
                    className={`priority-btn low ${editPriority === 'low' ? 'active' : ''}`}
                    onClick={() => setEditPriority('low')}
                  >
                    Low
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="task-text">{task.text}</div>
                <div className="task-meta">
                  <span className={`priority-badge ${task.priority}`}>
                    {task.priority === 'high' && '🔴'}
                    {task.priority === 'medium' && '🟡'}
                    {task.priority === 'low' && '🟢'}
                    {' '}{task.priority.toUpperCase()}
                  </span>
                  <span className="task-timestamp">🕐 {task.timestamp}</span>
                </div>
              </>
            )}
          </div>

          <div className="task-actions">
            {editingId === task.id ? (
              <>
                <button className="btn-icon btn-edit" onClick={saveEdit}>
                  💾 Simpan
                </button>
                <button className="btn-icon btn-delete" onClick={cancelEdit}>
                  ✖️ Batal
                </button>
              </>
            ) : (
              <>
                <button className="btn-icon btn-edit" onClick={() => startEdit(task)}>
                  ✏️ Edit
                </button>
                <button className="btn-icon btn-delete" onClick={() => deleteTask(task.id)}>
                  🗑️ Hapus
                </button>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
