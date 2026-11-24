import express, { Request, Response } from "express";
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

type userDto = {
  email: string;
  password: string;
};

userRouter.post(
  "/login",
  asyncHandler(async (req: Request<{}, {}, userDto>, res: Response) => {
    const { email, password } = req.body;
    const user = await userService.loginUser(email, password);
    const token = generateToken(user.id, user.email);
    res.cookie("token", token, {
      maxAge: 15 * 60 * 60,
      httpOnly: true,
      secure: true,
      sameSite: "none",
      path: "/"
    });
    res.status(200).json({
      message: "login successful",
      user: { id: user.id, email: user.email },
    });
    return;
  }),
);
userRouter.post(
  "/register",
  asyncHandler(async (req: Request<{}, {}, userDto>, res: Response) => {
    const { email, password } = req.body;
    const user = await userService.registerUser(email, password);
    
    const token = generateToken(user.id, user.email);
    res.cookie("token", token, {
      maxAge: 15 * 60 * 60,
      httpOnly: true,
      secure: true,
      sameSite: "none",
    });

    res.status(200).json({
      message: "registration successful",
      user: { id: user.id, email: user.email },
    });
    return;
  }),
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
