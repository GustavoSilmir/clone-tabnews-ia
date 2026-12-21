import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.mjs"],
    globalSetup: ["tests/global-setup.mjs"],
    // A home espera a API do TabNews (até 8 s) antes de terminar a resposta.
    testTimeout: 20_000,
  },
});
