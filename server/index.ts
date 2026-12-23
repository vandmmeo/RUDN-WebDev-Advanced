import express, { type ErrorRequestHandler } from "express";
import * as cardsController from "./controllers/cards.controller.ts";

const app = express();
const port = 3001;

app.use(express.json());

app.get("/cards", cardsController.get);
app.post("/cards", cardsController.post);
app.delete("/cards/:id", cardsController.remove);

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
