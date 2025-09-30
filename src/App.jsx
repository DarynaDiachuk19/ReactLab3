import AddTodoForm from "./components/AddTodoForm";
import TodoList from "./components/TodoList";
import "./components/Todo.css";

export default function App() {
  return (
    <div className="todo-container">
      <div className="todo-box">
        <h1 className="todo-title">To-Do List</h1>
        <TodoList />
      </div>
    </div>
  );
}