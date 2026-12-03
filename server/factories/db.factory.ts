import { env } from "../shared/env";
import { MongoUserRepository } from "../adapters/repositories/mongodb/user.repository";
import { AppError } from "../shared/error";
export type ProviderType = "sqlitedb" | "mongodb" | "postgresdb";

export class DbProviderFactory {
  static getDbProvider(provider: ProviderType) {
    switch (provider) {
      case "mongodb":
        return new MongoUserRepository(env.MONGO_URI);
      default:
        throw new AppError(`invalid db provider ${provider}`, 500);
    }
  }
}
