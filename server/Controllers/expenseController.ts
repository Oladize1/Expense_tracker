import { Request, Response } from "express";
import { Expense } from "../Models/expense";
import { User } from "../Models/auth";
import { AppError } from "../Utils/error";

interface ExpenseType {
  title: string;
  amount: number;
  category: string;
}

export const getAllExpenses = async (req: Request, res: Response) => {
  const userId = req.user.id;
  const getAllUsersExpenses = await Expense.find({ user: userId });
  if (!getAllUsersExpenses) throw new AppError("No Expenses record", 404);

  return res.status(200).json(getAllUsersExpenses);
};

export const createExpense = async (req: Request, res: Response) => {
  const userId = req.user.id;

  const { title, amount, category }: ExpenseType = req.body;
  if (!title || !amount || !category)
    throw new AppError("All fields are required", 400);
  const user = await User.findById(userId);
  if (!user) throw new AppError("UnAuthorized to perform this action", 401);

  const checkExpense = await Expense.findOne({
    user: user._id,
    category: category,
  });
  if (checkExpense) {
    checkExpense.amount += Number(amount);
    await checkExpense.save();
    return res.status(200).json({
      message: "Expense Updated",
      expense: checkExpense,
    });
  } else {
    const newExpense = new Expense({
      title: title.trim(),
      amount: amount,
      category: category,
      user: user._id,
    });
    await newExpense.save().then(console.log).catch(console.error);
    user.expenses.push(newExpense._id);
    await user.save();
    return res.status(201).json(newExpense);
  }
};

export const editExpense = async (
  req: Request<{ Id: string }>,
  res: Response,
) => {
  const { Id } = req.params;
  const { title, amount, category }: ExpenseType = req.body;
  const userId = req.user.id;
  const user = await User.findById(userId);
  if (!user) throw new AppError("Unauthorized to perform this action", 401);
  const checkExpense = await Expense.findById(Id);
  if (!checkExpense) throw new AppError("Expense Not Found", 404);
  if (checkExpense.user.toString() !== userId)
    throw new AppError("UnAuthorized", 401);
  const newExpense: Partial<ExpenseType> = {};
  if (title) newExpense.title = title;
  if (amount) newExpense.amount = amount;
  if (category) newExpense.category = category;
  const updatedExpense = await Expense.findByIdAndUpdate(Id, newExpense, {
    new: true,
  });
  return res.status(200).json(updatedExpense);
};

export const deleteExpense = async (
  req: Request<{ Id: string }>,
  res: Response,
) => {
  const { Id } = req.params;
  const userId = req.user.id;
  const user = await User.findById(userId);
  const checKExistence = await Expense.findById(Id);
  if (!checKExistence) throw new AppError("Expenses Not Found", 404);
  if (!user) throw new AppError("User Not Found", 400);
  if (checKExistence.user.toString() !== userId)
    throw new AppError("Unauthorized to perform this axtion", 401);
  await Expense.findByIdAndDelete(Id);
  user.expenses = user.expenses.filter((exp) => exp.toString() !== Id);
  await user.save();
  return res.status(200).json({ message: "Deleted successfully" });
};
