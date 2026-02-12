import React, {useState} from 'react'
import TodoForm from './TodoForm'
import Todo from './Todo'
import { v4 as uuidv4 } from 'uuid';

export const TodoWrapper = () => {
  const [todos, setTodos] = useState([]);
  
  const addTodo = todo => {
    if (todo.trim() === '') return;
    setTodos([...todos, {id: uuidv4(), text: todo, isCompleted: false, isEditing: false}]);
  }
  
  const toggleComplete = id => {
    setTodos(todos.map(todo => 
      todo.id === id ? {...todo, isCompleted: !todo.isCompleted} : todo
    ));
  }
  
  const deleteTodo = id => {
    setTodos(todos.filter(todo => todo.id !== id));
  }
  
  const editTodo = id => {
    setTodos(todos.map(todo => 
      todo.id === id ? {...todo, isEditing: true} : todo
    ));
  }
  
  const editValue = (id, value) => {
    setTodos(todos.map(todo => 
      todo.id === id ? {...todo, text: value, isEditing: false} : todo
    ));
  }
  
  const editComplete = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? {...todo, isEditing: false} : todo
    ));
  }
  
  return (
    <div className='TodoWrapper'>
      <h1>Ma Todolist</h1>
      <TodoForm onAddTodo={addTodo} />
      <div className='todos-container'>
        {todos.map(todo => (
          <Todo 
            key={todo.id} 
            task={todo}
            deleteTodo={deleteTodo}
            editTodo={editTodo}
            editValue={editValue}
            toggleComplete={toggleComplete}
            editComplete={editComplete}
          />
        ))}
      </div>
      <div className='summary'>
        <p>{todos.filter(t => !t.isCompleted).length} tâche(s) restante(s)</p>
      </div>
    </div>
  )
}

export default TodoWrapper