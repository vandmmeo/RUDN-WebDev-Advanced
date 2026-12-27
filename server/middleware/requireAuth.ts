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
    req.user = { id: Number(payload.sub), role: payload.role };
    next();
  } catch {
    res.status(401).json({ error: "Требуется вход" });
  }
}
