import { defineConfig } from "vitest/config";

// Credenciais do banco local, para os testes e para o `next start` que eles sobem.
// Variáveis já definidas no ambiente têm prioridade sobre as do arquivo.
process.loadEnvFile(new URL(".env.development", import.meta.url));

export default defineConfig({
  test: {
    include: ["tests/**/*.test.mjs"],
    globalSetup: ["tests/global-setup.mjs"],
    // A home espera a API do TabNews (até 8 s) antes de terminar a resposta.
    testTimeout: 20_000,
    // Falha o teste que termina sem executar nenhum `expect`.
    expect: { requireAssertions: true },
  },
});
