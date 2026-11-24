import jwt from "jsonwebtoken";
import { env } from "./env";

export const generateToken = (userId: string, email: string) => {
  return jwt.sign({ id: userId, email}, env.SECRET, { expiresIn: "15m" });
};