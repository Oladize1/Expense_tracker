import { Request, Response, NextFunction } from "express";
import jwt, { JsonWebTokenError, JwtPayload } from "jsonwebtoken";
import { env } from "../shared/env";
import { AppError } from "../Utils/error";
import { MongoUserRepository } from "../adapters/repositories/mongodb/user.repository";


export interface AuthPayload extends JwtPayload {
  id: string;
  email: string;
}

function isAuthPayload(value: unknown): value is AuthPayload {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    "email" in value &&
    "iat" in value &&
    "exp" in value
  );
}

export const isAuth = async (
  req: Request,
  _res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    console.log(req.cookies);
    
    const cookies: Record<string, unknown> = req.cookies
    const token = cookies.token
    
   if (typeof token !== "string") {
     throw new AppError("Token not provided", 401);
   }

   const verifyToken = jwt.verify(token, env.SECRET)

     if (!isAuthPayload(verifyToken)) {
       throw new AppError("Unauthorized user", 403);
     }

     const userRepository = new MongoUserRepository(env.MONGO_URI)

     const user = await userRepository.getAuthPayload(verifyToken.id);
     
     if (!user) throw new AppError("Invalid Token", 401);

     req.user = user;
    next();
  } catch (error) {
    if (error instanceof AppError) return next(error);
    if (error instanceof JsonWebTokenError) {
      return next(new AppError("Invalid Token", 403));
    }
    return next(error);
  }
};
