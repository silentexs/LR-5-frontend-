import React, {useState} from 'react';

function AddTaskForm({onAdd}) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text);
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{marginBottom: '20px'}}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Введите задачу"
        style={{padding: '8px', marginRight: '10px', width: '70%'}}
      />
      <button type="submit" style={{padding: '8px'}}>
        Добавить
      </button>
    </form>
  );
}

export default AddTaskForm;