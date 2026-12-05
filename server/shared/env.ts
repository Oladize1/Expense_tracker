import { configDotenv } from "dotenv";
configDotenv();

function requiredEnvVariables(key: string) {
  const value = process.env[key];
  if (!value) {
    throw new Error(`env variable ${key} is not provided`);
  }
  return value;
}

export const env = {
  PORT: Number(process.env.PORT) || 4000,
  SECRET: requiredEnvVariables("SECRET"),
  MONGO_URI: requiredEnvVariables("MONGO_URI"),
  DB_PROVIDER: requiredEnvVariables("DB_PROVIDER"),
  CLIENT_URL: process.env.CLIENT_URL || "http://localhost:5173",
  NODE_ENV: process.env.NODE_ENV || "development",
} as const;
