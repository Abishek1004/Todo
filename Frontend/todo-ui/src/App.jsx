import React, { useEffect, useRef, useState } from "react";
import "./App.css";

const API = "http://localhost:8081/todos";

function App() {

  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("MEDIUM");
  const [editingId, setEditingId] = useState(null);

  // Dropdown
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef();
  const priorities = ["LOW", "MEDIUM", "HIGH"];

  // Fetch Todos
  useEffect(() => {
    fetch(API)
      .then(res => res.json())
      .then(data => setTodos(data))
      .catch(err => console.log(err));
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (!dropdownRef.current?.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);

    return () => {
      document.removeEventListener("mousedown", handler);
    };
  }, []);

  // ADD + UPDATE
  const saveTodo = async () => {

    if (!title) {
      alert("Title required!");
      return;
    }

    const todoData = {
      title,
      description,
      completed: false,
      priority
    };

    // UPDATE
    if (editingId) {

      const res = await fetch(`${API}/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(todoData)
      });

      const updated = await res.json();

      setTodos(
        todos.map(todo =>
          todo.id === editingId ? updated : todo
        )
      );

      setEditingId(null);

    } else {

      // CREATE
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(todoData)
      });

      const data = await res.json();
      setTodos([...todos, data]);
    }

    setTitle("");
    setDescription("");
    setPriority("MEDIUM");
  };

  // DELETE
  const deleteTodo = async (id) => {

    await fetch(`${API}/${id}`, {
      method: "DELETE"
    });

    setTodos(todos.filter(todo => todo.id !== id));
  };

  // EDIT
  const editTodo = (todo) => {
    setTitle(todo.title);
    setDescription(todo.description);
    setPriority(todo.priority);
    setEditingId(todo.id);
  };

  return (
    <div className="container">

      <h1 className="title">Smart Todo</h1>

      <input
        className="input"
        placeholder="Todo title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        className="input"
        placeholder="Description..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      {/* Animated Dropdown */}
      <div className="dropdown" ref={dropdownRef}>

        <div
          className="dropdown-header"
          onClick={() => setOpen(!open)}
        >
          {priority}

          <span className={`arrow ${open ? "rotate" : ""}`}>
            ▼
          </span>
        </div>

        {open && (
          <div className="dropdown-list">

            {priorities.map(p => (
              <div
                key={p}
                className="dropdown-item"
                onClick={() => {
                  setPriority(p);
                  setOpen(false);
                }}
              >
                {p}
              </div>
            ))}

          </div>
        )}

      </div>

      <button className="button" onClick={saveTodo}>
        {editingId ? "Update Todo" : "Add Todo"}
      </button>


      {/* TODOS */}

      {todos.map(todo => {

        const badge =
          todo.priority === "HIGH"
            ? "badge high"
            : todo.priority === "MEDIUM"
              ? "badge medium"
              : "badge low";

        return (
          <div key={todo.id} className="todo">

            <div>
              <h3>{todo.title}</h3>
              <p>{todo.description}</p>

              <span className={badge}>
                {todo.priority}
              </span>
            </div>

            <div style={{ display: "flex", gap: "8px" }}>

              <button
                className="editBtn"
                onClick={() => editTodo(todo)}
              >
                Edit
              </button>

              <button
                className="deleteBtn"
                onClick={() => deleteTodo(todo.id)}
              >
                Delete
              </button>

            </div>

          </div>
        );

      })}

    </div>
  );
}

export default App;
