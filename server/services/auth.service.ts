import bcrypt from "bcryptjs";
import * as usersRepository from "../repositories/users.repository.ts";
import type { User } from "../types/user.ts";
import { createToken } from "../token.ts";

export async function register(email: string, displayName: string, password: string): Promise<User | null> {
  const passwordHash = await bcrypt.hash(password, 10);
  return usersRepository.insert(email, displayName, passwordHash);
}

export async function login(email: string, password: string): Promise<{ token: string; user: User } | null> {
  const found = await usersRepository.findByEmailWithHash(email);
  if (!found || !(await bcrypt.compare(password, found.passwordHash))) return null;
  return { token: createToken(found.user.id, found.user.role), user: found.user };
}

export async function findUser(id: number): Promise<User | undefined> {
  return usersRepository.findById(id);
}
