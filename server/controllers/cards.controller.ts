import type { Request, Response } from "express";
import * as cardsService from "../services/cards.service.ts";

export async function getAll(_req: Request, res: Response) {
  const cards = await cardsService.getAllCards();
  res.json(cards);
}

export async function create(req: Request, res: Response) {
  const card = await cardsService.createCard(req.body.title);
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

export async function setDone(req: Request<{ id: string }>, res: Response) {
  const card = await cardsService.setCardDone(req.params.id, req.body.isDone);
  if (!card) {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }

  res.json(card);
}
