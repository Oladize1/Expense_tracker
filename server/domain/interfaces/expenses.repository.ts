export type Expense = {
  id: string;
  title: string;
  amount: number;
  category: string;
  user: string;
  createdAt: Date;
  updatedAt: Date;
};

export interface ExpenseRepository {
  getAllExpenses(userId: string): Promise<Expense[] | null>;
  createExpenses(
    userId: string,
    title: string,
    amount: number,
    category: string,
  ): Promise<Expense | null>;
  editExpenses(
    id: string,
    expenseId: string,
    title?: string,
    amount?: number,
    category?: string,
  ): Promise<Expense | null>;
  deleteExpenses(id: string, expenseId: string): Promise<Expense | null>;
}
