import express, { type ErrorRequestHandler } from "express";
import type { Card } from "./types/card.ts";

const app = express();
const port = 3001;

const cards: Card[] = [
  { id: "1", title: "Спроектировать структуру доски", isDone: true, isUrgent: false },
  { id: "2", title: "Подключить доску к серверу", isDone: false, isUrgent: true },
  { id: "3", title: "Добавить фильтр выполненных карточек", isDone: false, isUrgent: false },
];

app.use(express.json());

app.get("/cards", (_req, res) => {
  res.json(cards);
});

app.post("/cards", (req, res) => {
  const title = req.body?.title;
  if (typeof title !== "string" || !title.trim()) {
    res.status(400).json({ error: "Укажите название карточки" });
    return;
  }

  const card: Card = {
    id: crypto.randomUUID(),
    title: title.trim(),
    isDone: false,
    isUrgent: false,
  };

  cards.push(card);
  res.status(201).json(card);
});

app.delete("/cards/:id", (req, res) => {
  const index = cards.findIndex((card) => card.id === req.params.id);
  if (index === -1) {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }

  cards.splice(index, 1);
  res.status(204).end();
});

app.use((_req, res) => {
  res.status(404).json({ error: "Маршрут не найден" });
});

const handleError: ErrorRequestHandler = (err, _req, res, next) => {
  if (res.headersSent) {
    next(err);
    return;
  }

  if (err.status >= 400 && err.status < 500) {
    res.status(err.status).json({ error: "Некорректный запрос" });
    return;
  }

  console.error(err);
  res.status(500).json({ error: "Внутренняя ошибка сервера" });
};

app.use(handleError);

app.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`);
});
