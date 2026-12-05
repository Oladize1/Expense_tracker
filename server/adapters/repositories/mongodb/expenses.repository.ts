import { isValidObjectId } from "mongoose";
import {
  Expense,
  ExpenseRepository,
} from "../../../domain/interfaces/expenses.repository";
import { ExpenseModel } from "./expenses.model";

export class MongoExpenseRepository implements ExpenseRepository {
  async getAllExpenses(userId: string): Promise<Expense[] | null> {
    const expenses = await ExpenseModel.find({ user: userId }).sort({
      createdAt: -1,
    });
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
    const expense = new ExpenseModel({
      title: title.trim(),
      amount,
      category: category.trim(),
      user: userId,
    });
    await expense.save();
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
    if (!isValidObjectId(expenseId)) {
      return null;
    }

    const newExpense: Partial<Pick<Expense, "title" | "amount" | "category">> =
      {};
    if (title !== undefined) newExpense.title = title.trim();
    if (amount !== undefined) newExpense.amount = amount;
    if (category !== undefined) newExpense.category = category.trim();

    const expense = await ExpenseModel.findOneAndUpdate(
      { _id: expenseId, user: id },
      newExpense,
      { new: true },
    );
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

  async deleteExpenses(id: string, expenseId: string): Promise<Expense | null> {
    if (!isValidObjectId(expenseId)) {
      return null;
    }

    const expense = await ExpenseModel.findOneAndDelete({
      _id: expenseId,
      user: id,
    });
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
}
