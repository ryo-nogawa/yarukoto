import { Hono } from "hono";
import { logger } from "hono/logger";

export const app = new Hono();

app.use(logger());

app.get("/api/health", (c) => {
  return c.json({ status: "ok" });
});
