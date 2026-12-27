import type { Card } from "../types/card";

export async function fetchCards(hideDone: boolean): Promise<Card[]> {
  const response = await fetch(`/api/cards?hideDone=${hideDone}`);
  if (!response.ok) throw new Error("Не удалось загрузить карточки");
  return response.json();
}

export async function createCard(title: string): Promise<Card> {
  const response = await fetch("/api/cards", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, isDone: false, isUrgent: false }),
  });
  if (!response.ok) throw new Error("Не удалось создать карточку");
  return response.json();
}

export async function setCardDone(id: string, isDone: boolean): Promise<Card> {
  const response = await fetch(`/api/cards/${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ isDone }),
  });
  if (!response.ok) throw new Error("Не удалось сохранить отметку");
  return response.json();
}
