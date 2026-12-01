import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { Todo } from "../types";
import { TodoItem } from "./TodoItem";

const todo: Todo = {
  id: 1,
  title: "牛乳を買う",
  completed: false,
  createdAt: "2026-11-29T09:00:00.000Z",
};

describe("TodoItem", () => {
  it("タイトルを表示する", () => {
    render(<TodoItem todo={todo} onToggle={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.getByText("牛乳を買う")).toBeInTheDocument();
  });

  it("チェックを押すと、onToggleがそのTodoで呼ばれる", async () => {
    const onToggle = vi.fn();
    render(<TodoItem todo={todo} onToggle={onToggle} onDelete={vi.fn()} />);

    await userEvent.click(screen.getByRole("checkbox"));

    expect(onToggle).toHaveBeenCalledWith(todo);
  });

  it("削除ボタンを押すと、onDeleteがidで呼ばれる", async () => {
    const onDelete = vi.fn();
    render(<TodoItem todo={todo} onToggle={vi.fn()} onDelete={onDelete} />);

    await userEvent.click(screen.getByRole("button", { name: "削除" }));

    expect(onDelete).toHaveBeenCalledWith(1);
  });
});
