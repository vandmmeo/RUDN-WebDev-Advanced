import type { Card } from "../types/card.ts";
import * as cardsRepository from "../repositories/cards.repository.ts";

// Временно, до темы 6: все карточки создаёт пользователь из seed.sql.
const CURRENT_USER_ID = 1;

export async function getAllCards(hideDone = false): Promise<Card[]> {
  return cardsRepository.getAllCards(hideDone);
}

export async function createCard(title: string): Promise<Card> {
  return cardsRepository.createCard(title, CURRENT_USER_ID);
}

export async function deleteCard(id: number): Promise<boolean> {
  return cardsRepository.deleteCard(id);
}

export async function setCardDone(id: number, isDone: boolean): Promise<Card | undefined> {
  return cardsRepository.setCardDone(id, isDone);
}
