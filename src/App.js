import { useState } from "react";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [todos, setTodos] = useState([]);
  const [tab, setTab] = useState("todo");

  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  // ADD TODO
  const addTodo = () => {
    if (!title.trim()) return;

    const newTodo = {
      id: Date.now(),
      title,
      description,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setTitle("");
    setDescription("");
  };

  // DELETE
  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  // TOGGLE COMPLETE
  const toggleComplete = (id) => {
    setTodos(
      todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  };

  // START EDIT
  const startEdit = (todo) => {
    setEditId(todo.id);
    setEditTitle(todo.title);
    setEditDescription(todo.description);
  };

  // SAVE EDIT
  const saveEdit = () => {
    setTodos(
      todos.map((t) =>
        t.id === editId
          ? {
              ...t,
              title: editTitle,
              description: editDescription,
            }
          : t,
      ),
    );

    setEditId(null);
    setEditTitle("");
    setEditDescription("");
  };

  const filteredTodos = todos.filter((t) =>
    tab === "todo" ? !t.completed : t.completed,
  );

  return (
    <div className="container">
      <h1 className="title">Todo App</h1>

      {/* INPUT SECTION */}
      <div className="card">
        <input
          className="input"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="textarea"
          placeholder="Task description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button className="addBtn" onClick={addTodo}>
          Add Task
        </button>
      </div>

      {/* TABS */}
      <div className="tabs">
        <button
          className={`tabBtn ${tab === "todo" ? "activeTab" : ""}`}
          onClick={() => setTab("todo")}
        >
          Todo
        </button>

        <button
          className={`tabBtn ${tab === "completed" ? "activeTab" : ""}`}
          onClick={() => setTab("completed")}
        >
          Completed
        </button>
      </div>

      {/* TODO LIST */}
      <div className="list">
        {filteredTodos.length === 0 && (
          <p className="emptyText">No tasks here</p>
        )}

        {filteredTodos.map((todo) => (
          <div className="todoCard" key={todo.id}>
            <h3 className={todo.completed ? "doneText" : ""}>{todo.title}</h3>

            <p>{todo.description}</p>

            <div className="actions">
              <button
                className="doneBtn"
                onClick={() => toggleComplete(todo.id)}
              >
                {todo.completed ? "Undo" : "Done"}
              </button>

              <button className="editBtn" onClick={() => startEdit(todo)}>
                Edit
              </button>

              <button className="deleteBtn" onClick={() => deleteTodo(todo.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* EDIT MODAL */}
      {editId && (
        <div className="modal">
          <div className="modalBox">
            <h2>Edit Task</h2>

            <input
              className="input"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              placeholder="Edit title"
            />

            <textarea
              className="textarea"
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              placeholder="Edit description"
            />

            <button className="addBtn" onClick={saveEdit}>
              Save Changes
            </button>

            <button className="cancelBtn" onClick={() => setEditId(null)}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
