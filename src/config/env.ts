import dotenv from "dotenv";
dotenv.config();
import { z } from "zod";
import ms, { StringValue } from "ms";

const durationSchema = z.custom<StringValue>((value) => {
  return typeof value === "string" && ms(value as StringValue) !== undefined;
});

const envSchema = z.object({
  PORT: z.coerce.number().default(8080),

  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),

  MONGO_DB_URI: z.string().min(1, "MongoDB URI is required"),

  CLIENT_URL: z.url(),

  GOOGLE_OAUTH_CLIENT_ID: z.string().min(1),
  GOOGLE_OAUTH_CLIENT_SECRET: z.string().min(1),

  CRYPTO_ENCRYPTION_KEY: z.string().min(32),

  JWT_SECRET_KEY: z
    .string()
    .min(32, "JWT secret must be at least 32 characters"),

  AUTH_EXPIRES_IN: durationSchema,

  MY_GMAIL_PASSWORD: z.string().min(1),
  MY_GMAIL_ID: z.email(),

  SALT_ROUND: z.coerce.number().int().min(8).max(15),

  REDIS_URL: z.string().min(1),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error("\n❌ Invalid environment variables:\n");

  console.error(z.prettifyError(parsedEnv.error));

  process.exit(1);
}

export const env = parsedEnv.data;

export type Environment = z.infer<typeof envSchema>;
