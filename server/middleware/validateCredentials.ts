import type { NextFunction, Request, Response } from "express";

export function validateCredentials(req: Request, res: Response, next: NextFunction) {
  const { email, password } = req.body ?? {};
  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      typeof password !== "string" || password.length < 8) {
    res.status(400).json({ error: "Укажите корректную почту и пароль не короче восьми символов" });
    return;
  }

  req.body.email = email.trim().toLowerCase();
  next();
}
