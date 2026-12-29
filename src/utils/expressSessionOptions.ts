import { env } from "@/config/env.js";
import MongoStore from "connect-mongo";
import { SessionOptions } from "express-session";

const expressSessionOptions: SessionOptions = {
  cookie: { httpOnly: true, maxAge: 84600000 },
  secret: env.JWT_SECRET_KEY,
  resave: false,
  saveUninitialized: false,
  name: "OAuth-session",
  store: MongoStore.create({
    mongoUrl: env.MONGO_DB_URI,
    ttl: 14 * 24 * 60 * 60, // 14 days expiration
  }),
};

export default expressSessionOptions;
