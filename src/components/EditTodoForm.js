import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faTimes } from '@fortawesome/free-solid-svg-icons';

const EditTodoForm = ({ task, editValue, editComplete }) => {
  const [value, setValue] = useState(task.text);
  
  const handlesubmit = e => {
    e.preventDefault();
    editValue(task.id, value);
    editComplete(task.id);
  }
  
  return (
    <form className='EditTodoForm' onSubmit={handlesubmit}>
      <input 
        type='text' 
        className='edit-input' 
        value={value}
        onChange={(e) => setValue(e.target.value)}
        autoFocus
      />
      <button className='edit-confirm' type='submit'>
        <FontAwesomeIcon icon={faCheck} />
      </button>
      <button 
        className='edit-cancel' 
        type='button'
        onClick={() => editComplete(task.id)}
      >
        <FontAwesomeIcon icon={faTimes} />
      </button>
    </form>
  )
}

export default EditTodoForm