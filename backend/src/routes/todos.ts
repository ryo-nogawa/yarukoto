import { zValidator } from "@hono/zod-validator";
import { desc, eq } from "drizzle-orm";
import { Hono } from "hono";
import z from "zod";
import { db } from "../db/index.js";
import { todos } from "../db/schema.js";

// 入力のルール（スキーマ）
const createTodoSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "タイトルは必須です")
    .max(100, "タイトルは100字以内です"),
});

const updateTodoSchema = z
  .object({
    title: z.string().trim().min(1).max(100).optional(),
    completed: z.boolean().optional(),
  })
  .refine(
    (v) => v.title !== undefined || v.completed !== undefined,
    "更新する項目がありません",
  );

// URLの:idは文字列なので、数値に変換してからチェックする
const idParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});

// ルート
export const todosRoute = new Hono()
  // 一覧
  .get("/", async (c) => {
    const rows = await db.select().from(todos).orderBy(desc(todos.createdAt));
    return c.json(rows);
  })

  // 作成
  .post(
    "/",
    zValidator("json", createTodoSchema, (result, c) => {
      if (!result.success) {
        const message =
          result.error.issues[0]?.message ?? "入力が正しくありません";
        return c.json({ message }, 400);
      }
    }),
    async (c) => {
      const { title } = c.req.valid("json");
      const [created] = await db.insert(todos).values({ title }).returning();
      return c.json(created, 201);
    },
  )

  // 更新
  .patch(
    "/:id",
    zValidator("param", idParamSchema),
    zValidator("json", updateTodoSchema),
    async (c) => {
      const { id } = c.req.valid("param");
      const input = c.req.valid("json");
      const [updated] = await db
        .update(todos)
        .set(input)
        .where(eq(todos.id, id))
        .returning();
      if (!updated) {
        return c.json({ message: "Todoが見つかりません" }, 404);
      }
      return c.json(updated);
    },
  )

  // 削除
  .delete("/:id", zValidator("param", idParamSchema), async (c) => {
    const { id } = c.req.valid("param");
    const [deleted] = await db
      .delete(todos)
      .where(eq(todos.id, id))
      .returning();
    if (!deleted) {
      return c.json({ message: "Todoが見つかりません" }, 404);
    }
    return c.body(null, 204);
  });
