import { beforeEach, describe, expect, it } from "vitest";
import { db } from "./index.js";
import { todos } from "./schema.js";

beforeEach(async () => {
  await db.delete(todos);
});

describe("todos テーブル", () => {
  it("追加したTodoを取得できる", async () => {
    await db.insert(todos).values({ title: "テスト用のTodo" });

    const rows = await db.select().from(todos);

    expect(rows).toHaveLength(1);
    expect(rows[0].title).toBe("テスト用のTodo");
    expect(rows[0].completed).toBe(false);
  });
});
