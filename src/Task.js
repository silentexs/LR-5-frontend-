import React from 'react';

function Task({task, onDelete, onToggleComplete}) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      marginBottom: '10px',
      padding: '8px',
      borderRadius: '5px',
      border: '1px solid #ccc',
      textDecoration: task.completed ? 'line-through' : 'none',
      color: task.completed ? '#888' : '#000'
    }}>

      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggleComplete(task.id)}
        style={{marginRight: '10px'}}
      />
      <span style={{flex: '1'}}>{task.text}</span>
      <button 
        onClick={() => onDelete(task.id)}
        style={{marginLeft: '10px', padding: '5px 10px'}}
      >
        Удалить
      </button>
    </div>
  );
}

export default Task;