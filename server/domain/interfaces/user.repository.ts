export type User = {
  id: string;
  email: string;
  password: string;
  expenses?: Expense[];
};

export type Expense = {
  id: string;
  title: string;
  amount: number;
  category: string;
  user: string;
  createdAt: Date;
  updatedAt: Date;
};

export interface UserRepository {
  loginUser(email: string, password: string): Promise<User | null>;
  registerUser(email: string, password: string): Promise<User | null>;
  checkAuth(userId: string): Promise<User | null>;
  getAuthPayload(userId: string): Promise<Pick<User, "id" | "email"> | null>;
}
