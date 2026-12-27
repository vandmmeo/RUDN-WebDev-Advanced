import type { Request, Response, NextFunction } from "express";
import { readToken } from "../token.ts";

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies?.token;
  if (typeof token !== "string") {
    res.status(401).json({ error: "Требуется вход" });
    return;
  }

  try {
    const payload = readToken(token);
    const id = Number(payload.sub);
    if (!Number.isSafeInteger(id) || id < 1) throw new Error("Некорректный id пользователя");
    req.user = { id, role: payload.role };
    next();
  } catch {
    res.status(401).json({ error: "Требуется вход" });
  }
}
