import React, { useState } from "react";

export default function AddTodoForm({ onAddTodo }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAddTodo(text);
    setText("");
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
  <input
    type="text"
    value={text}
    placeholder="New task..."
    onChange={(e) => setText(e.target.value)}
  />
  <button type="submit">Add</button>
</form>
  );
}