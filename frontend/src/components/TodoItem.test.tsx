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

function setup() {
  const handlers = { onToggle: vi.fn(), onDelete: vi.fn(), onRename: vi.fn() };
  render(<TodoItem todo={todo} {...handlers} />);
  return handlers;
}

describe("TodoItem", () => {
  it("タイトルを表示する", () => {
    setup();
    expect(screen.getByText("牛乳を買う")).toBeInTheDocument();
  });

  it("チェックを押すと、onToggleがそのTodoで呼ばれる", async () => {
    const { onToggle } = setup();
    await userEvent.click(screen.getByRole("checkbox"));
    expect(onToggle).toHaveBeenCalledWith(todo);
  });

  it("削除ボタンを押すと、onDeleteがidで呼ばれる", async () => {
    const { onDelete } = setup();
    await userEvent.click(screen.getByRole("button", { name: "削除" }));
    expect(onDelete).toHaveBeenCalledWith(1);
  });

  it("ダブルクリックで編集し、EnterでonRenameが呼ばれる", async () => {
    const { onRename } = setup();

    await userEvent.dblClick(screen.getByText("牛乳を買う"));
    const input = screen.getByRole("textbox", { name: "タイトルを編集" });
    await userEvent.clear(input);
    await userEvent.type(input, "豆乳を買う{Enter}");

    expect(onRename).toHaveBeenCalledWith(1, "豆乳を買う");
  });

  it("Escで編集をやめると、onRenameは呼ばれず元のタイトルに戻る", async () => {
    const { onRename } = setup();

    await userEvent.dblClick(screen.getByText("牛乳を買う"));
    await userEvent.type(
      screen.getByRole("textbox", { name: "タイトルを編集" }),
      "変更{Escape}",
    );

    expect(onRename).not.toHaveBeenCalled();
    expect(screen.getByText("牛乳を買う")).toBeInTheDocument();
  });
});
