import { memo } from "react";
function TodoListItems({ todo ,onDelete}) {
  return (
    <li>
      {todo.value}
      <button onClick={()=>onDelete(todo.id)}>X</button>

    </li>
  )

}

export default memo(TodoListItems);
