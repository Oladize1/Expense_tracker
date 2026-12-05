import express, { CookieOptions, Request, Response } from "express";
export const userRouter = express.Router();
import { UserService } from "./user.service";
import { asyncHandler } from "../../shared/asyncHandler";
import { DbProviderFactory, ProviderType } from "../../factories/db.factory";
import { env } from "../../shared/env";
import { isAuth } from "../../middleware/isAuth";
import { generateToken } from "../../shared/token";

const userService = new UserService(
  DbProviderFactory.getDbProvider(env.DB_PROVIDER as ProviderType),
);

type UserDto = {
  email: string;
  password: string;
};

const isProduction = env.NODE_ENV === "production";

const authCookieOptions: CookieOptions = {
  maxAge: 15 * 60 * 1000,
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
  path: "/",
};

userRouter.post(
  "/login",
  asyncHandler(async (req: Request<object, object, UserDto>, res: Response) => {
    const { email, password } = req.body;
    const user = await userService.loginUser(email, password);
    const token = generateToken(user.id, user.email);
    res.cookie("token", token, authCookieOptions);
    res.status(200).json({
      message: "login successful",
      user: { id: user.id, email: user.email },
    });
    return;
  }),
);

userRouter.post(
  "/register",
  asyncHandler(async (req: Request<object, object, UserDto>, res: Response) => {
    const { email, password } = req.body;
    const user = await userService.registerUser(email, password);

    const token = generateToken(user.id, user.email);
    res.cookie("token", token, authCookieOptions);

    res.status(201).json({
      message: "registration successful",
      user: { id: user.id, email: user.email },
    });
    return;
  }),
);

userRouter.post(
  "/logout",
  (_req: Request, res: Response) => {
    res.clearCookie("token", {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "none" : "lax",
      path: "/",
    });
    res.status(200).json({ message: "logout successful" });
    return;
  },
);

userRouter.get(
  "/checkAuth",
  isAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.user;
    const user = await userService.checkAuth(id);
    res.status(200).json({
      message: "user",
      user: { id: user.id, email: user.email },
    });
    return;
  }),
);
