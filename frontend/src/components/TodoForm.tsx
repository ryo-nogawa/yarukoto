import { useState, type FormEvent } from "react";

type Props = {
  onAdd: (title: string) => Promise<boolean>;
};

export function TodoForm({ onAdd }: Props) {
  const [title, setTitle] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    setSubmitting(true);
    const ok = await onAdd(trimmed);
    if (ok) setTitle("");
    setSubmitting(false);
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="やることを入力"
        maxLength={100}
        aria-label="新しいTodo"
      />
      <button type="submit" disabled={submitting || !title.trim()}>
        追加
      </button>
    </form>
  );
}
