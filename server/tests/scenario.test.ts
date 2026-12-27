import { afterAll, beforeEach, describe, expect, it } from "vitest";
import request from "supertest";
import { app } from "../app.ts";
import { pool } from "../db/pool.ts";
import { resetDb } from "./resetDb.ts";

beforeEach(resetDb);

describe("Сценарий: новый пользователь создаёт свою карточку", () => {
  it("проходит регистрацию, вход, работу с карточками и выход", async () => {
    const agent = request.agent(app);
    const email = `scenario-${Date.now()}@example.com`;

    const registered = await agent
      .post("/auth/register")
      .send({ email, password: "test1234" });
    expect(registered.status).toBe(201);

    const beforeLogin = await agent.post("/cards").send({ title: "Моя карточка" });
    expect(beforeLogin.status).toBe(401);

    const loggedIn = await agent
      .post("/auth/login")
      .send({ email, password: "test1234" });
    expect(loggedIn.status).toBe(200);

    const created = await agent.post("/cards").send({ title: "Моя карточка" });
    expect(created.status).toBe(201);
    expect(created.body.title).toBe("Моя карточка");

    const board = await agent.get("/cards");
    expect(board.status).toBe(200);
    expect(board.body).toHaveLength(4);

    const foreign = await agent.delete("/cards/1");
    expect(foreign.status).toBe(403);

    const own = await agent.delete(`/cards/${created.body.id}`);
    expect(own.status).toBe(204);

    const loggedOut = await agent.post("/auth/logout");
    expect(loggedOut.status).toBe(204);

    const afterLogout = await agent.post("/cards").send({ title: "После выхода" });
    expect(afterLogout.status).toBe(401);
  });
});

afterAll(async () => {
  await pool.end();
});
