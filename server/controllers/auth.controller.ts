import type { Request, Response } from "express";
import * as authService from "../services/auth.service.ts";

const AUTH_COOKIE = {
  httpOnly: true,
  sameSite: "lax" as const,
  maxAge: 2 * 60 * 60 * 1000,
};

export async function register(req: Request, res: Response) {
  const { email, displayName, password } = req.body;
  const user = await authService.register(email, typeof displayName === "string" ? displayName.trim() : email, password);
  if (!user) {
    res.status(409).json({ error: "Пользователь с такой почтой уже зарегистрирован" });
    return;
  }
  res.status(201).json(user);
}

export async function login(req: Request, res: Response) {
  const result = await authService.login(req.body.email, req.body.password);
  if (!result) {
    res.status(401).json({ error: "Неверная почта или пароль" });
    return;
  }
  res.cookie("token", result.token, AUTH_COOKIE);
  res.json(result.user);
}

export function logout(_req: Request, res: Response) {
  res.clearCookie("token", { httpOnly: true, sameSite: "lax" });
  res.status(204).end();
}

export async function me(req: Request, res: Response) {
  const user = await authService.findUser(req.user!.id);
  if (!user) {
    res.status(401).json({ error: "Требуется вход" });
    return;
  }
  res.json(user);
}
