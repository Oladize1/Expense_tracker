import {
  UserRepository,
  User,
} from "../../../domain/interfaces/user.repository";
import { UserModel } from "./user.model";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";

export class MongoUserRepository implements UserRepository {
  constructor(private readonly connectionString: string) {}

  async connect(): Promise<void> {
    try {
      await mongoose.connect(this.connectionString);
      console.log("database connect successfully");
    } catch (error) {
      console.log(error);
      throw new Error("error connecting database");
    }
  }

  async disconnect(): Promise<void> {
    await mongoose.disconnect();
  }
  async loginUser(email: string, password: string): Promise<User | null> {
    const user = await UserModel.findOne({ email });
    if (!user) {
      return null;
    }
    const confirmPassword = bcrypt.compareSync(password, user.password);
    if (!confirmPassword) {
      return null;
    }
    return {
      id: user._id.toString(),
      email: user.email,
      password: user.password,
    };
  }
  async registerUser(email: string, password: string): Promise<User | null> {
    const user = await UserModel.findOne({ email });
    if (user) {
      return null;
    }
    const hashPassword = bcrypt.hashSync(password, 10);
    const newUser = new UserModel({
      email,
      password: hashPassword,
    });
    await newUser.save();
    return {
      id: newUser._id.toString(),
      email: newUser.email,
      password: newUser.password,
    };
  }
  async checkAuth(userId: string): Promise<User | null> {
    const user = await UserModel.findById(userId);
    if (!user) return null;
    return { id: user._id.toString(), email: user.email, password: user.password };
  }

  async getAuthPayload(
    userId: string,
  ): Promise<Pick<User, "id" | "email"> | null> {
    const user = await UserModel.findById(userId);
    if (!user) return null;
    return { id: user._id.toString(), email: user.email };
  }
}
