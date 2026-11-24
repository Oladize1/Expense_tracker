import { configDotenv } from "dotenv";
configDotenv()

function requiredEnvVariables(key: string){
    const value = process.env[key]
    if (!value) {
        throw new Error(`env variable ${key} is not provided`)
    }
    return value
}

export const env = {
    PORT: Number(process.env.PORT) || 4000,
    SECRET: requiredEnvVariables("SECRET"),
    MONGO_URI: requiredEnvVariables("MONGO_URI"),
    DB_PROVIDER: requiredEnvVariables("DB_PROVIDER")
} as const