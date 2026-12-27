process.loadEnvFile(".env.test");

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("Тесты остановлены: в server/.env.test отсутствует DATABASE_URL");
}

let databaseName = "";
try {
  databaseName = new URL(databaseUrl).pathname.replace(/^\//, "");
} catch {
  throw new Error("Тесты остановлены: DATABASE_URL в server/.env.test некорректен");
}

if (databaseName !== "kanban_test") {
  throw new Error("Тесты остановлены: разрешена только отдельная база kanban_test");
}

if (!process.env.JWT_SECRET) {
  throw new Error("Тесты остановлены: в server/.env.test отсутствует JWT_SECRET");
}
