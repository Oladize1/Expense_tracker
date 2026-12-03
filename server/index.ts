import express, { Request,  Response } from "express";
import cors from "cors";
import cookieParser from "cookie-parser"

import { env } from "./shared/env";
import { errorHandler } from "./middleware/errorHandler";
import { DbProviderFactory, ProviderType } from "./factories/db.factory";

import { userRouter } from "./module/user/user.route";
import { expenseRouter } from "./module/expense/expense.route";

const app = express();
const PORT = env.PORT;

app.use(express.json());
app.use(cookieParser())

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use("/api/auth", userRouter);
app.use("/api/expenses", expenseRouter)


app.get("/test", (_req: Request, res: Response) => {
  res.send("<h1>hello world tested</h1>");
  return
});

app.use((_req: Request, res: Response)=>{
  res.status(404).json({message: "Invalid Endpoint"})
})

app.use(errorHandler);

const connectDataBase = async () => {
  try {
    const dbProvider = DbProviderFactory.getDbProvider(env.DB_PROVIDER as ProviderType)
    await dbProvider.connect()
    app.listen(PORT, () => {
      console.log(`Server listen on PORT ${PORT}`);
    });
  } catch (error) {
    throw new Error("error starting app");
  }
};

connectDataBase();
