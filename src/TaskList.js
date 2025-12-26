import React from 'react';
import Task from './Task';

function TaskList({tasks, onDelete, onToggleComplete}) {
  return (
    <div>
      {tasks.map(task => (
        <Task key={task.id} task={task} onDelete={onDelete} onToggleComplete={onToggleComplete}/>
      ))}
    </div>
  );
}

export default TaskList;