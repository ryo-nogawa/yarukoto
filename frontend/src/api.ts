import type { Todo } from "./types";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`/api${path}`, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.message ?? `通信に失敗しました(${res.status})`);
  }

  if (res.status === 204) {
    return undefined as T;
  }
  return (await res.json()) as T;
}

type TodoUpdate = Partial<Pick<Todo, "title" | "completed">>;

export const api = {
  list: () => request<Todo[]>("/todos"),
  create: (title: string) =>
    request<Todo>("/todos", {
      method: "POST",
      body: JSON.stringify({ title }),
    }),
  update: (id: number, input: TodoUpdate) =>
    request<Todo>(`/todos/${id}`, {
      method: "PATCH",
      body: JSON.stringify(input),
    }),
  remove: (id: number) => request<void>(`/todos/${id}`, { method: "DELETE" }),
};
