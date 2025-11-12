import React, { useState } from 'react';
import { Form } from 'react-bootstrap';

function TaskForm({ addTask }) {
  const [task, setTask] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (task.trim()) {
      addTask(task);
      setTask('');
    }
  };

  return (
    <Form onSubmit={handleSubmit} className="mb-4">
      <Form.Group>
        <Form.Control
          type="text"
          placeholder="Tambahkan task baru..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="task-input"
        />
      </Form.Group>
      <button type="submit" className="btn-add-task w-100 mt-3">
        ➕ Tambah Task
      </button>
    </Form>
  );
}

export default TaskForm;
