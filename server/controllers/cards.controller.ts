import type { Request, Response } from "express";
import * as cardsService from "../services/cards.service.ts";

export async function getAll(_req: Request, res: Response) {
  const cards = await cardsService.getAllCards();
  res.json(cards);
}

export async function create(req: Request, res: Response) {
  const title = req.body?.title;
  if (typeof title !== "string" || !title.trim()) {
    res.status(400).json({ error: "Укажите название карточки" });
    return;
  }

  const card = await cardsService.createCard(title.trim());
  res.status(201).json(card);
}

export async function remove(req: Request<{ id: string }>, res: Response) {
  const deleted = await cardsService.deleteCard(req.params.id);
  if (!deleted) {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }

  res.status(204).end();
}
