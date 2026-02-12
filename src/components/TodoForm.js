import React, {useState} from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons';

export const TodoForm = ({onAddTodo}) => {
  const [value, setValue] = useState('');
  
  const handlesubmit = e => {
    e.preventDefault();
    if (value.trim() !== '') {
      onAddTodo(value);
      setValue('');
    }
  }
  
  return (
    <form className='TodoForm' onSubmit={handlesubmit}>
      <input 
        type="text" 
        className='todo-input' 
        placeholder='Ajouter une nouvelle tâche...'
        value={value || ''}
        onChange={(e) => setValue(e.target.value)}
      />
      <button className='todo-button' type='submit'>
        <FontAwesomeIcon icon={faPlus} /> Ajouter
      </button>
    </form>
  )
}

export default TodoForm