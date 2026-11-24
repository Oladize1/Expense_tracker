import { UserRepository } from "../../domain/interfaces/user.repository";
import { AppError } from "../../Utils/error";
import { ValidationFactory } from "../../factories/validation.factory";

export class UserService {
  constructor(private userRepository: UserRepository) {}

  async loginUser(email: string, password: string) {
    const user = await this.userRepository.loginUser(email, password);
    const error = ValidationFactory.validate({ email, password });
    if (error) throw new AppError(error, 400);
    if (!user) throw new AppError("invalid credentials", 400);
    return user;
  }
  async registerUser(email: string, password: string) {
    const user = await this.userRepository.registerUser(email, password);
    const error = ValidationFactory.validate({ email, password });
    if (error) throw new AppError(error, 400);
    if (!user) throw new AppError("email has been used", 400);
    return user;
  }

  async checkAuth(userId: string) {
    const user = await this.userRepository.checkAuth(userId);
    if (!user) throw new AppError("unAuthorized User", 401);
    return {id: user.id, email: user.email};
  }
}
