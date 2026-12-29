import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/**/*.test.js"],
    hookTimeout: 40_000,
    expect: {
      requireAssertions: true,
    },
  },
});
