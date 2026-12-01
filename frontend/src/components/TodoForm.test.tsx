import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { TodoForm } from "./TodoForm";

describe("TodoForm", () => {
  it("入力が空のときは、追加ボタンを押せない", () => {
    render(<TodoForm onAdd={vi.fn()} />);
    expect(screen.getByRole("button", { name: "追加" })).toBeDisabled();
  });

  it("追加に成功すると、空白を除いたタイトルでonAddが呼ばれ、入力欄が空になる", async () => {
    const onAdd = vi.fn().mockResolvedValue(true);
    render(<TodoForm onAdd={onAdd} />);
    const input = screen.getByRole("textbox", { name: "新しいTodo" });

    await userEvent.type(input, " 本を読む ");
    await userEvent.click(screen.getByRole("button", { name: "追加" }));

    expect(onAdd).toHaveBeenCalledWith("本を読む");
    await waitFor(() => expect(input).toHaveValue(""));
  });

  it("追加に失敗すると、入力内容が残る", async () => {
    const onAdd = vi.fn().mockResolvedValue(false);
    render(<TodoForm onAdd={onAdd} />);
    const input = screen.getByRole("textbox", { name: "新しいTodo" });

    await userEvent.type(input, "本を読む");
    await userEvent.click(screen.getByRole("button", { name: "追加" }));

    await waitFor(() => expect(onAdd).toHaveBeenCalled());
    expect(input).toHaveValue("本を読む");
  });
});
