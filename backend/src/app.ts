import { Hono } from "hono";
import { logger } from "hono/logger";
import { todosRoute } from "./routes/todos.js";

export const app = new Hono();

app.use(logger());

app.get("/api/health", (c) => {
  return c.json({ status: "ok" });
});

// /api/todos以下をtodoRouteに任せる
app.route("/api/todos", todosRoute);

// 想定外のエラーが起きた時の共通処理
app.onError((err, c) => {
  console.log(err);
  return c.json({ message: "サーバーでエラーが発生しました" }, 500);
});
