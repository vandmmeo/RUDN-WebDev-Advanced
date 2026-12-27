import jwt from "jsonwebtoken";
import type { Role } from "./types/user.ts";

const secret: string = process.env.JWT_SECRET ?? "";
if (!secret) throw new Error("Укажите JWT_SECRET в server/.env");

export type TokenPayload = { sub: string; role: Role };

export function createToken(userId: number, role: Role): string {
  return jwt.sign({ sub: String(userId), role }, secret, { expiresIn: "2h" });
}

export function readToken(token: string): TokenPayload {
  const payload = jwt.verify(token, secret);
  if (typeof payload === "string" || typeof payload.sub !== "string" ||
      (payload.role !== "user" && payload.role !== "moderator")) {
    throw new Error("Некорректный токен");
  }
  return { sub: payload.sub, role: payload.role };
}

