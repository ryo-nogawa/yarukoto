import { useState } from "react";
import "./App.css";
import { TodoForm } from "./components/TodoForm";
import { TodoItem } from "./components/TodoItem";
import type { Todo } from "./types";

const sampleTodos: Todo[] = [
  {
    id: 1,
    title: "yarukotoを完成させる",
    completed: false,
    createdAt: "2026-11-29T09:00:00.000Z",
  },
  {
    id: 2,
    title: "牛乳を買う",
    completed: true,
    createdAt: "2026-11-29T10:00:00.000Z",
  },
];

export default function App() {
  const [todos, setTodos] = useState<Todo[]>(sampleTodos);

  const handleAdd = async (title: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      title,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTodos((prev) => [newTodo, ...prev]);
    return true;
  };

  const handleToggle = (todo: Todo) => {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === todo.id ? { ...t, completed: !t.completed } : t,
      ),
    );
  };

  const handleDelete = (id: number) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <main className="app">
      <h1>yarukoto</h1>
      <TodoForm onAdd={handleAdd} />
      <ul className="todo-list">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        ))}
      </ul>
    </main>
  );
}
