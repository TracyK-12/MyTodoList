import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash, faEdit, faCheck } from '@fortawesome/free-solid-svg-icons';
import EditTodoForm from './EditTodoForm';

const Todo = ({task, deleteTodo, editTodo, editValue, toggleComplete, editComplete}) => {
  return (
    <div className={`Todo ${task.isCompleted ? 'completed' : ''}`}>
      {task.isEditing ? (
        <EditTodoForm 
          editValue={editValue} 
          editComplete={editComplete} 
          task={task}
        />
      ) : (
        <div className='todo-content'>
          <input 
            type='checkbox' 
            className='todo-checkbox'
            checked={task.isCompleted}
            onChange={() => toggleComplete(task.id)}
          />
          <span className='todo-text'>{task.text}</span>
          <div className='todo-actions'>
            <button 
              className='todo-edit'
              onClick={() => editTodo(task.id)}
              title='Éditer'
            >
              <FontAwesomeIcon icon={faEdit} />
            </button>
            <button 
              className='todo-delete'
              onClick={() => deleteTodo(task.id)}
              title='Supprimer'
            >
              <FontAwesomeIcon icon={faTrash} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Todo