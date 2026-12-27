import type { Request, Response } from "express";
import * as cardsService from "../services/cards.service.ts";

function parseCardId(value: string): number | undefined {
  const id = Number(value);
  return Number.isSafeInteger(id) && id > 0 ? id : undefined;
}

export async function getAll(req: Request, res: Response) {
  const cards = await cardsService.getAllCards(req.query.hideDone === "true");
  res.json(cards);
}

export async function create(req: Request, res: Response) {
  const card = await cardsService.createCard(req.body.title, req.user!.id);
  res.status(201).json(card);
}

export async function remove(req: Request<{ id: string }>, res: Response) {
  const id = parseCardId(req.params.id);
  if (id === undefined) {
    res.status(400).json({ error: "Некорректный id карточки" });
    return;
  }

  const result = await cardsService.deleteCard(id, req.user!.id, req.user!.role);
  if (result === "missing") {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }
  if (result === "forbidden") {
    res.status(403).json({ error: "Нельзя удалить чужую карточку" });
    return;
  }
  res.status(204).end();
}

export async function setDone(req: Request<{ id: string }>, res: Response) {
  const id = parseCardId(req.params.id);
  if (id === undefined) {
    res.status(400).json({ error: "Некорректный id карточки" });
    return;
  }

  const card = await cardsService.setCardDone(id, req.body.isDone);
  if (!card) {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }
  res.json(card);
}
