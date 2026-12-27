import { Router } from "express";
import * as cardsController from "../controllers/cards.controller.ts";
import { validateNewCard } from "../middleware/validateNewCard.ts";
import { validateCardDone } from "../middleware/validateCardDone.ts";
import { validateHideDone } from "../middleware/validateHideDone.ts";
import { requireAuth } from "../middleware/requireAuth.ts";

export const cardsRouter = Router();

cardsRouter.get("/", validateHideDone, cardsController.getAll); // публичное чтение
cardsRouter.post("/", requireAuth, validateNewCard, cardsController.create); // только вошедший
cardsRouter.patch("/:id", requireAuth, validateCardDone, cardsController.setDone); // только вошедший
cardsRouter.delete("/:id", requireAuth, cardsController.remove); // только вошедший
