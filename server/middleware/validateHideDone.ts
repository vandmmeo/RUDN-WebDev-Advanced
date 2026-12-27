import type { NextFunction, Request, Response } from "express";

export function validateHideDone(req: Request, res: Response, next: NextFunction) {
  const value = req.query.hideDone;
  if (value !== undefined && value !== "true" && value !== "false") {
    res.status(400).json({ error: "Параметр hideDone должен быть true или false" });
    return;
  }
  next();
}
