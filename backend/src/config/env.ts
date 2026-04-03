import dotenv from "dotenv";
import fs from "fs";
import path from "path";

const envCandidates = [
  path.resolve(__dirname, "../../.env"),
  path.resolve(__dirname, "../../../backend/.env"),
  path.resolve(process.cwd(), ".env"),
  path.resolve(process.cwd(), "backend/.env")
];

const envPath = envCandidates.find((candidate) => fs.existsSync(candidate));
dotenv.config(envPath ? { path: envPath } : undefined);

export const getEnv = () => ({
  port: Number(process.env.PORT || 3000),
  aiApiKey: (process.env.AI_API_KEY || "").trim(),
  aiBaseUrl: process.env.AI_BASE_URL || "https://api.groq.com/openai/v1",
  aiModel: process.env.AI_MODEL || "llama-3.3-70b-versatile"
});

export const env = getEnv();

export const envDebug = {
  envPath: envPath || "not_found",
  aiKeyLoaded: Boolean((process.env.AI_API_KEY || "").trim())
};
