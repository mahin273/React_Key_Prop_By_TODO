import { useCallback, useState } from 'react';
import './App.css'
import TodoInput from './TodoInput';
import TodoList from './TodoList';

function App() {
  const [todos, setTodos] = useState([{ id: 1, value: "Learn React" }])

  function oneTodoFormSubmit(value) {
    if (value) {
      setTodos([...todos,{id:todos.length+1,value}])
    }

  }
  function deleteTodobyId(id) {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const memoDeleteTodoCallback = useCallback(deleteTodobyId, [todos])

  return (
    <>
      <TodoInput onSubmit={oneTodoFormSubmit} />
      <TodoList listOfTodos={todos} onDeleteTodo={memoDeleteTodoCallback} />
    </>
  );
}

export default App
