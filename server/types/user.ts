export type User = {
  id: number;
  email: string;
  displayName: string;
  role: "user" | "moderator";
};
