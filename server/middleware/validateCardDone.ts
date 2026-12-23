import type { NextFunction, Request, Response } from "express";

export function validateCardDone(req: Request, res: Response, next: NextFunction) {
  if (typeof req.body?.isDone !== "boolean") {
    res.status(400).json({ error: "Поле isDone должно быть логическим значением" });
    return;
  }

  next();
}
