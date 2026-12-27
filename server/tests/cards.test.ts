import { afterAll, beforeEach, describe, expect, it } from "vitest";
import request from "supertest";
import { app } from "../app.ts";
import { pool } from "../db/pool.ts";
import { resetDb } from "./resetDb.ts";

beforeEach(resetDb);

async function loginAs(email: string, password = "qwerty123") {
  const response = await request(app)
    .post("/auth/login")
    .send({ email, password });

  expect(response.status).toBe(200);
  return response.headers["set-cookie"];
}

describe("GET /cards", () => {
  it("отдаёт три начальные карточки без входа", async () => {
    const response = await request(app).get("/cards");

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(3);
  });
});

describe("POST /cards", () => {
  it("без cookie отвечает 401", async () => {
    const response = await request(app).post("/cards").send({ title: "Новая карточка" });

    expect(response.status).toBe(401);
  });

  it("вошедшему пользователю отвечает 201 с созданной карточкой", async () => {
    const cookie = await loginAs("anna@example.com");
    const response = await request(app)
      .post("/cards")
      .set("Cookie", cookie)
      .send({ title: "Новая карточка" });

    expect(response.status).toBe(201);
    expect(response.body.title).toBe("Новая карточка");
    expect(response.body.id).toBeDefined();
  });
});

describe("DELETE /cards/:id", () => {
  it("без cookie отвечает 401", async () => {
    const response = await request(app).delete("/cards/1");

    expect(response.status).toBe(401);
  });

  it("владелец удаляет свою карточку с ответом 204", async () => {
    const cookie = await loginAs("anna@example.com");
    const response = await request(app).delete("/cards/1").set("Cookie", cookie);

    expect(response.status).toBe(204);
  });

  it("запрещает удалить чужую карточку и оставляет её на доске", async () => {
    const cookie = await loginAs("anna@example.com");
    const response = await request(app).delete("/cards/2").set("Cookie", cookie);
    const board = await request(app).get("/cards");

    expect(response.status).toBe(403);
    expect(board.body).toHaveLength(3);
    expect(board.body.some((card: { id: number }) => card.id === 2)).toBe(true);
  });

  it("разрешает модератору удалить чужую карточку", async () => {
    const cookie = await loginAs("boris@example.com");
    const response = await request(app).delete("/cards/3").set("Cookie", cookie);

    expect(response.status).toBe(204);
  });

  it("отвечает 404 для отсутствующей карточки", async () => {
    const cookie = await loginAs("anna@example.com");
    const response = await request(app).delete("/cards/999").set("Cookie", cookie);

    expect(response.status).toBe(404);
  });

  it("отвечает 400 для некорректного id", async () => {
    const cookie = await loginAs("anna@example.com");
    const response = await request(app).delete("/cards/abc").set("Cookie", cookie);

    expect(response.status).toBe(400);
  });

  it("назначает владельца из токена, игнорируя ownerId в теле", async () => {
    const email = `new-${Date.now()}@example.com`;
    const registration = await request(app)
      .post("/auth/register")
      .send({ email, password: "test1234" });
    expect(registration.status).toBe(201);

    const creatorCookie = await loginAs(email, "test1234");
    const created = await request(app)
      .post("/cards")
      .set("Cookie", creatorCookie)
      .send({ title: "Чужая карточка", ownerId: 1 });
    expect(created.status).toBe(201);

    const annaCookie = await loginAs("anna@example.com");
    const removal = await request(app)
      .delete(`/cards/${created.body.id}`)
      .set("Cookie", annaCookie);

    expect(removal.status).toBe(403);
  });
});

afterAll(async () => {
  await pool.end();
});
