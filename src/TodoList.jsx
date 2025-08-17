import { useCallback } from 'react';
import TodoListItems from './TodoListItems';

function TodoList({ listOfTodos,onDeleteTodo }) {

  function deleteTodo(id){
    onDeleteTodo?.(id)

  }

  const memoDeleteTodoCallback = useCallback(deleteTodo, [onDeleteTodo])

  return (
    <ul>
      {listOfTodos?.map(todo => {
        return (
          <TodoListItems
            key={todo.id}
            todo={todo}
            onDelete={memoDeleteTodoCallback}
          />
        );
      })}
    </ul>
  );
}

export default TodoList;
