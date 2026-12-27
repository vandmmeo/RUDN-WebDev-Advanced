import { pool } from "../db/pool.ts";
import type { User } from "../types/user.ts";

type UserRow = {
  id: number;
  email: string;
  display_name: string;
  role: "user" | "moderator";
  password_hash: string;
};

function toUser(row: UserRow): User {
  return {
    id: row.id,
    email: row.email,
    displayName: row.display_name,
    role: row.role,
  };
}

export async function insert(
  email: string,
  displayName: string,
  passwordHash: string,
): Promise<User | null> {
  try {
    const result = await pool.query<UserRow>(
      "INSERT INTO users (email, display_name, password_hash) VALUES ($1, $2, $3) RETURNING id, email, display_name, role, password_hash",
      [email, displayName, passwordHash],
    );
    return toUser(result.rows[0]);
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === "23505") {
      return null;
    }
    throw error;
  }
}
