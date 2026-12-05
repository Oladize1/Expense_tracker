import { isValidObjectId } from "mongoose";
import { ExpenseRepository } from "../../domain/interfaces/expenses.repository";
import { AppError } from "../../shared/error";
import { ExpenseValidationFactory } from "../../factories/validation.factory";

export class ExpenseService {
  constructor(private expenseRepository: ExpenseRepository) {}

  async createExpense(
    userId: string,
    title: string,
    amount: number,
    category: string,
  ) {
    const error = ExpenseValidationFactory.validate({ title, amount, category });
    if (error) throw new AppError(error, 400);
    const expense = await this.expenseRepository.createExpenses(
      userId,
      title,
      amount,
      category,
    );
    return expense;
  }

  async getAllExpenses(userId: string) {
    return await this.expenseRepository.getAllExpenses(userId);
  }

  async editExpense(
    userId: string,
    expenseId: string,
    title?: string,
    amount?: number,
    category?: string,
  ) {
    if (!isValidObjectId(expenseId)) {
      throw new AppError("Invalid expense id", 400);
    }
    const error = ExpenseValidationFactory.validatePartial({
      title,
      amount,
      category,
    });
    if (error) throw new AppError(error, 400);

    const expense = await this.expenseRepository.editExpenses(
      userId,
      expenseId,
      title,
      amount,
      category,
    );
    if (!expense) throw new AppError("Failed to edit expense", 400);
    return expense;
  }

  async deleteExpense(id: string, expenseId: string) {
    if (!isValidObjectId(expenseId)) {
      throw new AppError("Invalid expense id", 400);
    }
    return await this.expenseRepository.deleteExpenses(id, expenseId);
  }
}
