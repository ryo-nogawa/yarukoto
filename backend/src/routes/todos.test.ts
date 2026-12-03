import { beforeEach, describe, expect, it } from "vitest";

import { app } from "../app.js";
import { db } from "../db/index.js";
import { todos } from "../db/schema.js";

beforeEach(async () => {
  await db.delete(todos);
});

// JSONを送るリクエストの共通部分
function jsonRequest(method: string, body: unknown): RequestInit {
  return {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  };
}

// テストの準備として、APIでTodoを1件作る
async function createTodo(title: string) {
  const res = await app.request("/api/todos", jsonRequest("POST", { title }));
  return res.json();
}

describe("POST /api/todos", () => {
  it("201と作成したTodoを返す", async () => {
    const res = await app.request(
      "/api/todos",
      jsonRequest("POST", { title: "牛乳を買う" }),
    );

    expect(res.status).toBe(201);
    expect(await res.json()).toMatchObject({
      title: "牛乳を買う",
      completed: false,
    });
  });

  it("前後の空白を取り除いて保存する", async () => {
    const created = await createTodo(" 本を読む ");
    expect(created.title).toBe("本を読む");
  });

  it("タイトルが空なら400と理由を返す", async () => {
    const res = await app.request(
      "/api/todos",
      jsonRequest("POST", { title: "" }),
    );

    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ message: "タイトルは必須です" });
  });
});

describe("GET /api/todos", () => {
  it("新しい順に一覧を返す", async () => {
    await createTodo("1件目");
    await createTodo("2件目");

    const res = await app.request("/api/todos");
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body.map((t: { title: string }) => t.title)).toEqual([
      "2件目",
      "1件目",
    ]);
  });
});

describe("PATCH /api/todos/:id", () => {
  it("完了状態を更新できる", async () => {
    const created = await createTodo("掃除する");

    const res = await app.request(
      `/api/todos/${created.id}`,
      jsonRequest("PATCH", { completed: true }),
    );

    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ id: created.id, completed: true });
  });

  it("存在しないidなら404を返す", async () => {
    const res = await app.request(
      "/api/todos/999999",
      jsonRequest("PATCH", { completed: true }),
    );
    expect(res.status).toBe(404);
  });

  it("更新する項目がなければ400を返す", async () => {
    const created = await createTodo("掃除する");
    const res = await app.request(
      `/api/todos/${created.id}`,
      jsonRequest("PATCH", {}),
    );
    expect(res.status).toBe(400);
  });
});

describe("DELETE /api/todos/:id", () => {
  it("204を返し、一覧から消える", async () => {
    const created = await createTodo("消すTodo");

    const res = await app.request(`/api/todos/${created.id}`, {
      method: "DELETE",
    });
    const list = await (await app.request("/api/todos")).json();

    expect(res.status).toBe(204);
    expect(list).toHaveLength(0);
  });

  it("存在しないidなら404を返す", async () => {
    const res = await app.request("/api/todos/999999", { method: "DELETE" });
    expect(res.status).toBe(404);
  });
});
