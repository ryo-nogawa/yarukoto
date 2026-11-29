import { config } from "dotenv";
import { drizzle } from "drizzle-orm/node-postgres";
config({ path: process.env.NODE_ENV === "test" ? ".env.test" : ".env" });

const url = process.env.DATABASE_URL;
if (!url) {
  throw new Error("DATABASE_URL が設定されていません。.envを確認してください");
}

export const db = drizzle(url);
