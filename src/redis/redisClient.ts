import { env } from "@/config/env.js";
import { Redis, RedisOptions } from "ioredis";

const redisOptions: RedisOptions = {
  host: "redis",
  port: 6379,
  maxRetriesPerRequest: null,
  enableReadyCheck: true,
};

const redisClient = new Redis(env.REDIS_URL);

redisClient.on("connect", () => {
  console.log("Redis client connected");
});

redisClient.on("ready", () => {
  console.log("Redis client ready");
});

redisClient.on("error", (err) => {
  console.error("Redis error:", err);
});

export default redisClient;
