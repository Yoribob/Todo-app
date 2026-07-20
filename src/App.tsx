import { useEffect, useState } from "react";
import type { Todo, TodoItemProps } from "./types";
import "../public/App.css";

function TodoItem({ todo, onToggle, onDelete, clearIsNew }: TodoItemProps) {
  return (
    <li
      className={[
        "todo_element",
        todo.removing ? "removing" : "",
        todo.isNew ? "pop-in" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      onAnimationEnd={() => {
        if (todo.isNew) clearIsNew(todo.id);
      }}
    >
      <span className={todo.done ? "todo-text done" : "todo-text"}>
        {todo.text}
      </span>
      <div className="todo_actions">
        <input
          className="todo_actions__done"
          type="checkbox"
          checked={todo.done}
          onChange={() => onToggle(todo.id)}
        />
        <button className="delete-btn" onClick={() => onDelete(todo.id)}>
          Delete
        </button>
      </div>
    </li>
  );
}

function Counter() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function LoadTodos() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/todos?_limit=5",
        );
        const data = await response.json();
        if (!data) {
          throw new Error("Failed to load");
        }

        const mappedTodos: Todo[] = data.map((item: any) => ({
          id: item.id.toString(),
          text: item.title,
          done: item.completed,
        }));

        setTodos(mappedTodos);
      } catch (err) {
        if (err instanceof Error) setError(err.message);
        else setError("Unknown error");
      } finally {
        setLoading(false);
      }
    }
    LoadTodos();
  }, []);

  function addTodo() {
    if (value.trim() === "") return;
    const todo: Todo = {
      id: crypto.randomUUID(),
      text: value,
      done: false,
      isNew: true,
    };
    setValue("");
    setTodos([...todos, todo]);
  }

  function deleteTodo(id: string) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, removing: true } : todo,
      ),
    );

    setTimeout(() => {
      setTodos((current) => current.filter((todo) => todo.id !== id));
    }, 250);
  }

  function toggleDone(id: string) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    );
  }

  function clearIsNew(id: string) {
    setTodos((current) =>
      current.map((todo) =>
        todo.id === id ? { ...todo, isNew: false } : todo,
      ),
    );
  }

  const sortedTodos = [...todos].sort(
    (a, b) => Number(b.done) - Number(a.done),
  );

  if (loading) {
    return (
      <div className="status-message loading">
        <p>Loading your todos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="status-message error">
        <p>Something went wrong: {error}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="input-wrapper">
        <input
          className="input-wrapper__field"
          type="text"
          placeholder="Type here.."
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button className="input-wrapper__submit" onClick={() => addTodo()}>
          +
        </button>
      </div>
      <ul className="todo-list">
        {sortedTodos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={toggleDone}
            onDelete={deleteTodo}
            clearIsNew={clearIsNew}
          />
        ))}
      </ul>
    </div>
  );
}

function App() {
  return (
    <div>
      <div className="heading-group">
        <h1 className="title">TODO project</h1>
        <h5 className="subtitle heading-group">using react and typescript</h5>
      </div>
      <Counter />
    </div>
  );
}

export default App;
