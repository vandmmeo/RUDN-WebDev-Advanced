import { pool } from "../db/pool.ts";
import type { Card } from "../types/card.ts";

type CardRow = {
  id: number;
  title: string;
  is_done: boolean;
  is_urgent: boolean;
  owner_id: number;
};

function toCard(row: CardRow): Card {
  return { id: String(row.id), title: row.title, isDone: row.is_done, isUrgent: row.is_urgent };
}

export async function getAllCards(hideDone: boolean): Promise<Card[]> {
  const result = hideDone
    ? await pool.query<CardRow>("SELECT id, title, is_done, is_urgent, owner_id FROM cards WHERE is_done = $1 ORDER BY id", [false])
    : await pool.query<CardRow>("SELECT id, title, is_done, is_urgent, owner_id FROM cards ORDER BY id");
  return result.rows.map(toCard);
}

export async function createCard(title: string, ownerId: number): Promise<Card> {
  const result = await pool.query<CardRow>(
    "INSERT INTO cards (title, owner_id) VALUES ($1, $2) RETURNING id, title, is_done, is_urgent, owner_id",
    [title, ownerId],
  );
  return toCard(result.rows[0]);
}

export async function getCardOwner(id: number): Promise<number | undefined> {
  const result = await pool.query<{ owner_id: number }>("SELECT owner_id FROM cards WHERE id = $1", [id]);
  return result.rows[0]?.owner_id;
}

export async function deleteCard(id: number): Promise<boolean> {
  const result = await pool.query("DELETE FROM cards WHERE id = $1", [id]);
  return (result.rowCount ?? 0) > 0;
}

export async function setCardDone(id: number, isDone: boolean): Promise<Card | undefined> {
  const result = await pool.query<CardRow>(
    "UPDATE cards SET is_done = $2 WHERE id = $1 RETURNING id, title, is_done, is_urgent, owner_id",
    [id, isDone],
  );
  return result.rows[0] ? toCard(result.rows[0]) : undefined;
}
