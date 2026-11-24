import { Request, Response, NextFunction} from "express";
import { AppError } from "../Utils/error";

export const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ message: err.message });
    return
  }
  res.status(500).json({ message: "Ïnternal Server Error" });
  return
};
