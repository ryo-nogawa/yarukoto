import { defineConfig } from "vitest/config";

process.loadEnvFile(".env.test");

export default defineConfig({
  test: {
    env: {
      DATABASE_URL: process.env.DATABASE_URL,
    },
    fileParallelism: false,
  },
});
