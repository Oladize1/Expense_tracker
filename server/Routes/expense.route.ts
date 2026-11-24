import express from "express";
export const expenseRouter = express.Router();
import { asyncHandler } from "../Utils/helper";
import {
  createExpense,
  getAllExpenses,
  editExpense,
  deleteExpense,
} from "../Controllers/expenseController";
import { isAuth } from "../Middleware/isAuth";

expenseRouter.use(isAuth);
expenseRouter
  .route("/")
  .get(asyncHandler(getAllExpenses))
  .post(asyncHandler(createExpense));
expenseRouter
  .route("/:Id")
  .patch(asyncHandler(editExpense))
  .delete(asyncHandler(deleteExpense));
