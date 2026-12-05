import { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import { AppError } from "../shared/error";

export const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ message: err.message });
    return;
  }
  if (
    err instanceof mongoose.Error.CastError ||
    err instanceof mongoose.Error.ValidationError
  ) {
    res.status(400).json({ message: err.message });
    return;
  }
  res.status(500).json({ message: "Internal Server Error" });
  return;
};
