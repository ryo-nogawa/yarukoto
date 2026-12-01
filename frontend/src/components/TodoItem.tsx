import type { Todo } from "../types";

type Props = {
  todo: Todo;
  onToggle: (todo: Todo) => void;
  onDelete: (id: number) => void;
};

export function TodoItem({ todo, onToggle, onDelete }: Props) {
  return (
    <li className="todo-item">
      <label>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo)}
        />
        <span className={todo.completed ? "done" : ""}>{todo.title}</span>
      </label>
      <button type="button" onClick={() => onDelete(todo.id)}>
        削除
      </button>
    </li>
  );
}
