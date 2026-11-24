import jwt from "jsonwebtoken";
import { env } from "./env";

export const generateToken = (userId: string) => {
  return jwt.sign({ id: userId }, env.SECRET, { expiresIn: "15m" });
};