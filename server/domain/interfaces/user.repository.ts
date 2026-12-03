import { Expense } from "./expenses.repository";
export type User = {
  id: string;
  email: string;
  password: string;
  expenses?: Expense[];
};

export interface UserRepository {
  loginUser(email: string, password: string): Promise<User | null>;
  registerUser(email: string, password: string): Promise<User | null>;
  checkAuth(userId: string): Promise<User | null>;
  getAuthPayload(userId: string): Promise<Pick<User, "id" | "email"> | null>;
}
