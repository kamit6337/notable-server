import { env } from "@/config/env.js";
import { CorsOptions } from "cors";

export const corsOptions: CorsOptions = {
  origin: [
    // "https://notable-client.onrender.com",
    // "https://notable-client-8u6c.onrender.com",
    "http://localhost:5173",
    env.CLIENT_URL,
  ],
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  credentials: true,
};
