import { describe, expect, it } from "vitest";
import { countActive, filterTodos } from "./filterTodos";
import type { Todo } from "./types";

const todos: Todo[] = [
  {
    id: 1,
    title: "未完了のTodo",
    completed: false,
    createdAt: "2026-11-29T09:00:00.000Z",
  },
  {
    id: 2,
    title: "完了したTodo",
    completed: true,
    createdAt: "2026-11-29T10:00:00.000Z",
  },
  {
    id: 3,
    title: "もう1つの未完了",
    completed: false,
    createdAt: "2026-11-29T11:00:00.000Z",
  },
];

const ids = (list: Todo[]) => list.map((t) => t.id);

describe("fileterTodos", () => {
  it("allはすべてを返す", () => {
    expect(ids(filterTodos(todos, "all"))).toEqual([1, 2, 3]);
  });

  it("activeは未完了だけを返す", () => {
    expect(ids(filterTodos(todos, "active"))).toEqual([1, 3]);
  });

  it("completedは未完了だけを返す", () => {
    expect(ids(filterTodos(todos, "completed"))).toEqual([2]);
  });
});

describe("countActive", () => {
  it("未完了の件数を返す", () => {
    expect(countActive(todos)).toBe(2);
  });

  it("からの配列なら0を返す", () => {
    expect(countActive([])).toBe(0);
  });
});
