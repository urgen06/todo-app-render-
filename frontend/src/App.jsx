import { useState, useEffect } from "react";

const API = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    fetch(`${API}/todos`)
      .then(r => r.json())
      .then(setTodos);
  }, []);

  const addTodo = async () => {
    await fetch(`${API}/todos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    setText("");
    const updated = await fetch(`${API}/todos`).then(r => r.json());
    setTodos(updated);
  };

  const deleteTodo = async (id) => {
    await fetch(`${API}/todos/${id}`, { method: "DELETE" });
    setTodos(todos.filter(t => t.id !== id));
  };

  return (
    <div style={{ maxWidth: 500, margin: "50px auto", fontFamily: "sans-serif" }}>
      <h1>Todo App</h1>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Add a todo..."
        style={{ padding: 8, width: "70%" }}
      />
      <button onClick={addTodo} style={{ padding: 8, marginLeft: 8 }}>Add</button>
      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            {todo.text}
            <button onClick={() => deleteTodo(todo.id)} style={{ marginLeft: 8 }}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;