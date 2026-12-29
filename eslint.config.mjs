import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import nextVitals from "eslint-config-next/core-web-vitals";
import vitest from "@vitest/eslint-plugin";

export default defineConfig([
  js.configs.recommended,
  ...nextVitals,
  {
    files: ["tests/**/*.test.js"],
    ...vitest.configs.recommended,
    rules: {
      ...vitest.configs.recommended.rules,
      "vitest/no-mocks-import": "error",
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          fn: "Mocks are prohibited in tests",
          mock: "Mocks are prohibited in tests",
          spyOn: "Mocks are prohibited in tests",
        },
      ],
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    ".github/modernize/**",
  ]),
]);
