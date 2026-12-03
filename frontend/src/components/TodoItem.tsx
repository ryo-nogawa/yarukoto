import { useRef, useState } from "react";
import type { Todo } from "../types";

type Props = {
  todo: Todo;
  onToggle: (todo: Todo) => void;
  onDelete: (id: number) => void;
  onRename: (id: number, title: string) => void;
};

export function TodoItem({ todo, onToggle, onDelete, onRename }: Props) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.title);

  const cancelled = useRef(false);

  const finish = () => {
    const trimmed = draft.trim();
    if (cancelled.current || !trimmed) {
      setDraft(todo.title);
    } else if (trimmed !== todo.title) {
      onRename(todo.id, trimmed);
    }
    cancelled.current = false;
    setEditing(false);
  };

  return (
    <li className="todo-item">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo)}
        aria-label={`「${todo.title}」を完了にする`}
      />
      {editing ? (
        <input
          value={draft}
          autoFocus
          onChange={(e) => setDraft(e.target.value)}
          onBlur={finish}
          onKeyDown={(e) => {
            if (e.key === "Enter") e.currentTarget.blur();
            if (e.key === "Escape") {
              cancelled.current = true;
              e.currentTarget.blur();
            }
          }}
          aria-label="タイトルを編集"
        />
      ) : (
        <span
          className={todo.completed ? "done" : ""}
          onDoubleClick={() => setEditing(true)}
          style={{ flex: 1 }}
        >
          {todo.title}
        </span>
      )}
      <button type="button" onClick={() => onDelete(todo.id)}>
        削除
      </button>
    </li>
  );
}
