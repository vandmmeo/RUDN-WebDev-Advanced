import express, { type ErrorRequestHandler } from "express";
import * as cardsService from "./services/cards.service.ts";

const app = express();
const port = 3001;

app.use(express.json());

app.get("/cards", async (_req, res) => {
  const cards = await cardsService.getAllCards();
  res.json(cards);
});

app.post("/cards", async (req, res) => {
  const title = req.body?.title;
  if (typeof title !== "string" || !title.trim()) {
    res.status(400).json({ error: "Укажите название карточки" });
    return;
  }

  const card = await cardsService.createCard(title.trim());
  res.status(201).json(card);
});

app.delete("/cards/:id", async (req, res) => {
  const deleted = await cardsService.deleteCard(req.params.id);
  if (!deleted) {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }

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
