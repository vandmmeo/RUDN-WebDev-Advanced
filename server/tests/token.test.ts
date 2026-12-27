import { afterAll, describe, expect, it } from "vitest";
import { createToken, readToken } from "../token.ts";
import { pool } from "../db/pool.ts";

describe("JWT токен", () => {
  it("сохраняет id и роль пользователя", () => {
    const token = createToken(7, "moderator");
    const payload = readToken(token);

    expect(payload.sub).toBe("7");
    expect(payload.role).toBe("moderator");
  });

  it("отклоняет строку, которая не является токеном", () => {
    expect(() => readToken("не-токен")).toThrow();
  });
});

afterAll(async () => {
  await pool.end();
});
