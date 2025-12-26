import React from 'react';

function Filter({filter, setFilter}) {
  return (
    <div style={{marginBottom: '20px'}}>
      <label style={{marginRight: '10px'}}>
        <input
          type="radio"
          checked={filter === 'all'}
          onChange={() => setFilter('all')}
        /> Все
      </label>
      <label style={{marginRight: '10px'}}>
        <input
          type="radio"
          checked={filter === 'active'}
          onChange={() => setFilter('active')}
        /> Активные
      </label>
      <label>
        <input
          type="radio"
          checked={filter === 'completed'}
          onChange={() => setFilter('completed')}
        /> Выполненные
      </label>
    </div>
  );
}

export default Filter;