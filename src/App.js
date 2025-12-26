import React, { useState, useEffect } from 'react';
import TaskList from './TaskList';
import AddTaskForm from './AddTaskForm';
import Filter from './Filter';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const saved = localStorage.getItem('tasks');
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    if (text.trim() === '') return;
    setTasks([...tasks, {
      id: Date.now(),
      text: text,
      completed: false
    }]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? {...task, completed: !task.completed} : task
    ));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'completed') return task.completed;
    if (filter === 'active') return !task.completed;
    return true;
  });

  return (
    <div style={{padding: '20px', maxWidth: '500px', margin: 'auto'}}>
      <h1>Список задач</h1>
      <AddTaskForm onAdd={addTask} />
      <Filter filter={filter} setFilter={setFilter} />
      <TaskList 
        tasks={filteredTasks} 
        onDelete={deleteTask} 
        onToggleComplete={toggleComplete} 
      />
    </div>
  );
}

export default App;