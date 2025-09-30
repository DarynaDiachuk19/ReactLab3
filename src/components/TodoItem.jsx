import React, { useState } from "react";

export default function TodoItem({ id, text, onDelete }) {
  const [completed, setCompleted] = useState(false);

  return (
    <li className="todo-item">
  <input
    type="checkbox"
    checked={completed}
    onChange={() => setCompleted(!completed)}
  />
  <span className={`todo-text ${completed ? "completed" : ""}`}>
    {text}
  </span>
  <button className="delete-btn" onClick={() => onDelete(id)}>Delete</button>
</li>
  );
}