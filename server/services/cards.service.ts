import type { Card } from "../types/card.ts";
import type { Role } from "../types/user.ts";
import * as cardsRepository from "../repositories/cards.repository.ts";

export async function getAllCards(hideDone = false): Promise<Card[]> {
  return cardsRepository.getAllCards(hideDone);
}

export async function createCard(title: string, ownerId: number): Promise<Card> {
  return cardsRepository.createCard(title, ownerId);
}

export async function deleteCard(
  id: number,
  userId: number,
  role: Role,
): Promise<"deleted" | "forbidden" | "missing"> {
  const ownerId = await cardsRepository.getCardOwner(id);
  if (ownerId === undefined) return "missing";
  if (ownerId !== userId && role !== "moderator") return "forbidden";
  const deleted = await cardsRepository.deleteCard(id);
  return deleted ? "deleted" : "missing";
}

export async function setCardDone(id: number, isDone: boolean): Promise<Card | undefined> {
  return cardsRepository.setCardDone(id, isDone);
}
