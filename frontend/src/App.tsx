import { useEffect, useState } from "react";
import { api } from "./api";
import "./App.css";
import { TodoForm } from "./components/TodoForm";
import { TodoItem } from "./components/TodoItem";
import { countActive, filterTodos } from "./filterTodos";
import type { Filter, Todo } from "./types";

const FILTER_LABELS: Record<Filter, string> = {
  all: "すべて",
  active: "未完了",
  completed: "完了",
};

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<Filter>("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const showError = (e: unknown) => {
    setError(e instanceof Error ? e.message : "エラーが発生しました");
  };

  useEffect(() => {
    api
      .list()
      .then(setTodos)
      .catch(showError)
      .finally(() => setLoading(false));
  }, []);

  const handleAdd = async (title: string) => {
    try {
      setError(null);
      const created = await api.create(title);
      setTodos((prev) => [created, ...prev]);
      return true;
    } catch (e) {
      showError(e);
      return false;
    }
  };

  const handleToggle = async (todo: Todo) => {
    try {
      const updated = await api.update(todo.id, { completed: !todo.completed });
      setTodos((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    } catch (e) {
      showError(e);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await api.remove(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch (e) {
      showError(e);
    }
  };

  const handleRename = async (id: number, title: string) => {
    try {
      const updated = await api.update(id, { title });
      setTodos((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    } catch (e) {
      showError(e);
    }
  };

  const visibleTodos = filterTodos(todos, filter);
  const activeCount = countActive(todos);

  return (
    <main className="app">
      <h1>yarukoto</h1>
      <TodoForm onAdd={handleAdd} />

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      <div className="filters">
        {(Object.keys(FILTER_LABELS) as Filter[]).map((f) => (
          <button
            key={f}
            type="button"
            className={filter === f ? "active" : ""}
            onClick={() => setFilter(f)}
          >
            {FILTER_LABELS[f]}
          </button>
        ))}
      </div>

      {loading ? (
        <p>読み込み中...</p>
      ) : (
        <ul className="todo-list">
          {visibleTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggle}
              onDelete={handleDelete}
              onRename={handleRename}
            />
          ))}
        </ul>
      )}

      <p>残り {activeCount} 件</p>
    </main>
  );
}
