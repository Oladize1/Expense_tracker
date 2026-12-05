import express, { Request, Response } from "express";
export const expenseRouter = express.Router();
import { isAuth } from "../../middleware/isAuth";
import { asyncHandler } from "../../shared/asyncHandler";
import { ExpenseService } from "./expense.service";
import { DbProviderFactory, ProviderType } from "../../factories/db.factory";
import { env } from "../../shared/env";
import { AppError } from "../../shared/error";

type ExpenseDto = {
  title: string;
  amount: number;
  category: string;
};

type ExpenseEditDto = {
  title?: string;
  amount?: number;
  category?: string;
};

const expenseService = new ExpenseService(
  DbProviderFactory.getExpenseProvider(env.DB_PROVIDER as ProviderType),
);

expenseRouter.use(isAuth);

expenseRouter.get(
  "/",
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.user;
    const expenses = await expenseService.getAllExpenses(id);
    if (expenses && expenses.length < 1) {
      res.status(200).json({ message: "No Expenses", expenses });
      return;
    }
    res.status(200).json({ message: "Expenses", expenses });
    return;
  }),
);

expenseRouter.post(
  "/create",
  asyncHandler(async (req: Request<object, object, ExpenseDto>, res: Response) => {
    const { id } = req.user;
    const { title, amount, category } = req.body;
    const expense = await expenseService.createExpense(
      id,
      title,
      amount,
      category,
    );
    if (!expense) {
      throw new AppError("Failed to create Expense", 400);
    }
    res.status(201).json({ message: "Expense created Successfully", expense });
    return;
  }),
);

expenseRouter.patch(
  "/edit/:id",
  asyncHandler(
    async (
      req: Request<{ id: string }, object, ExpenseEditDto>,
      res: Response,
    ) => {
      const userId = req.user.id;
      const { id } = req.params;
      const { title, amount, category } = req.body;
      const expense = await expenseService.editExpense(
        userId,
        id,
        title,
        amount,
        category,
      );
      if (!expense) {
        throw new AppError("Failed to edit Expense", 400);
      }
      res.status(200).json({ message: "Expense edited Successfully", expense });
      return;
    },
  ),
);

expenseRouter.delete(
  "/delete/:id",
  asyncHandler(async (req: Request<{ id: string }>, res: Response) => {
    const userId = req.user.id;
    const { id } = req.params;
    const expense = await expenseService.deleteExpense(userId, id);
    if (!expense) {
      throw new AppError("Failed to delete Expense", 400);
    }
    res.status(200).json({ message: "Expense deleted Successfully", expense });
    return;
  }),
);
