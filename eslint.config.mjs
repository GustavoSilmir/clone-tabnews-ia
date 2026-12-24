import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import vitest from "@vitest/eslint-plugin";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";

const NO_MOCKS =
  "Mocks são proibidos: os testes usam o servidor e o banco de verdade (AGENTS.md).";

const eslintConfig = defineConfig([
  {
    files: ["**/*.{js,jsx,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  {
    files: ["tests/**/*.test.mjs"],
    extends: [vitest.configs.recommended],
  },
  {
    // Inclui os arquivos de apoio, que também poderiam criar mocks.
    files: ["tests/**/*.{js,jsx,mjs,cjs}"],
    plugins: { vitest },
    rules: {
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          mock: NO_MOCKS,
          doMock: NO_MOCKS,
          mockObject: NO_MOCKS,
          importMock: NO_MOCKS,
          fn: NO_MOCKS,
          spyOn: NO_MOCKS,
          stubGlobal: NO_MOCKS,
          stubEnv: NO_MOCKS,
          useFakeTimers: NO_MOCKS,
          setSystemTime: NO_MOCKS,
        },
      ],
      "vitest/no-mocks-import": "error",
      "vitest/no-import-node-test": "error",
    },
  },
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
