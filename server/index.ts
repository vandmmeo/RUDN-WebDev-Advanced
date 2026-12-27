import express, { type ErrorRequestHandler } from "express";
import cookieParser from "cookie-parser";
import { cardsRouter } from "./routes/cards.routes.ts";
import { authRouter } from "./routes/auth.routes.ts";

const app = express();
const port = 3001;

app.use(express.json());
app.use(cookieParser());
app.use("/cards", cardsRouter);
app.use("/auth", authRouter);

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




