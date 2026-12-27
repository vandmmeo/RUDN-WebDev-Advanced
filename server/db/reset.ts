import { readFile } from "node:fs/promises";
import pg from "pg";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) throw new Error("Укажите DATABASE_URL в server/.env");

const pool = new pg.Pool({ connectionString: databaseUrl });
try {
  await pool.query(await readFile(new URL("./schema.sql", import.meta.url), "utf8"));
  await pool.query(await readFile(new URL("./seed.sql", import.meta.url), "utf8"));
} finally {
  await pool.end();
}
