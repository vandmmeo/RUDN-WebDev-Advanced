import express from "express";
import type { Card } from "./types/card.ts";

const app = express();
const port = 3001;

const cards: Card[] = [
  { id: "1", title: "Спроектировать структуру доски", isDone: true, isUrgent: false },
  { id: "2", title: "Подключить доску к серверу", isDone: false, isUrgent: true },
  { id: "3", title: "Добавить фильтр выполненных карточек", isDone: false, isUrgent: false },
];

app.get("/cards", (_req, res) => {
  res.json(cards);
});

app.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`);
});
