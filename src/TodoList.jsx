import { useEffect, useState } from "react";

function TodoCardList() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=30")
      .then((res) => res.json())
      .then((data) => setTodos(data))
      .catch((err) => console.log("Кате", err));
  }, []);

  if (todos.length === 0) return <div>Тапсырма жуктедып жатыр...</div>;

  return (
    <div>
      <h2>Тапсырма тізімі</h2>
      <div className="todo-list">
        {todos.map((todo) => (
          <div
            key={todo.id}
            className={'todo-card ${ todo.completed ? "completed" : "not-completed"}'}
          >
            <strong>{todo.title}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TodoCardList;