import type { Request, Response } from "express";
import * as authService from "../services/auth.service.ts";

export async function register(req: Request, res: Response) {
  const { email, displayName, password } = req.body;
  const user = await authService.register(email, typeof displayName === "string" ? displayName.trim() : email, password);
  if (!user) {
    res.status(409).json({ error: "Пользователь с такой почтой уже зарегистрирован" });
    return;
  }

  res.status(201).json(user);
}
