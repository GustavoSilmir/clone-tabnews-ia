// Temporário: erros propositais para confirmar que o CI bloqueia o merge.
import { describe, expect, test, vi } from "vitest";

describe("erros propositais", () => {
  test("tem uma variável não usada", () => {
    const unused = 1;

    expect(true).toBe(true);
  });

  test("usa um mock", () => {
    const mock = vi.fn(() => 1);

    expect(mock()).toBe(1);
  });

  test("tem um expect que nunca é executado", () => {
    [].forEach((item) => {
      expect(item).toBe(1);
    });
  });
});
