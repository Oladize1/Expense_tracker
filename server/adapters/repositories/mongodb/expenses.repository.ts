import {
  Expense,
  ExpenseRepository,
} from "../../../domain/interfaces/expenses.repository";
import { ExpenseModel } from "./expenses.model";

export class MongoExpenseRepository implements ExpenseRepository {
  async getAllExpenses(userId: string): Promise<Expense[] | null> {
    const expenses = await ExpenseModel.find({ user: userId });
    if (!expenses) {
      return null;
    }
    const result = expenses.map(
      ({ _id, user, title, amount, category, createdAt, updatedAt }) => ({
        id: String(_id),
        title,
        amount,
        category,
        user: String(user),
        createdAt,
        updatedAt,
      }),
    );
    return result;
  }
  async createExpenses(
    userId: string,
    title: string,
    amount: number,
    category: string,
  ): Promise<Expense | null> {
    const expense = new ExpenseModel({ title, amount, category, user: userId });
    await expense.save();
    if (!expense) {
      return null;
    }
    return {
      id: expense._id.toString(),
      title: expense.title,
      amount: expense.amount,
      category: expense.category,
      user: expense.user.toString(),
      createdAt: expense.createdAt,
      updatedAt: expense.updatedAt,
    };
  }
  async editExpenses(
    id: string,
    expenseId: string,
    title?: string,
    amount?: number,
    category?: string,
  ): Promise<Expense | null> {
    const newExpense: Partial<Expense> = {}
    if (title) newExpense.title = title
    if (amount) newExpense.amount = amount
    if (category) newExpense.category = category
    const expense = await ExpenseModel.findByIdAndUpdate(
      expenseId,
      newExpense,
      { new: true },
    );
    if (!expense) {
      return null;
    }
    if (expense.user.toString() !== id) {
      return null;
    }
    return {
      id: expense._id.toString(),
      title: expense.title,
      amount: expense.amount,
      category: expense.category,
      user: expense.user.toString(),
      createdAt: expense.createdAt,
      updatedAt: expense.updatedAt,
    };
  }
  async deleteExpenses(id: string, expenseId: string): Promise<Expense | null> {
    const expense = await ExpenseModel.findById(expenseId);
    if (!expense) {
      return null;
    }
    if (expense.user.toString() !== id) {
      return null;
    }
    await ExpenseModel.findByIdAndDelete(expenseId);
    return {
      id: expense._id.toString(),
      title: expense.title,
      amount: expense.amount,
      category: expense.category,
      user: expense.user.toString(),
      createdAt: expense.createdAt,
      updatedAt: expense.updatedAt,
    };
  }
}
