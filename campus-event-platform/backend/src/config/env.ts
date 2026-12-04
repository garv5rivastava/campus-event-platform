// Loads values from the .env file and checks that the important ones exist.
// Every other file imports settings from here instead of reading process.env directly.
import dotenv from "dotenv";

dotenv.config({ quiet: true });

function required(name: string): string {
  const value = process.env[name];
  if (!value || value.trim() === "") {
    throw new Error(`Missing required environment variable: ${name}. Check your backend/.env file.`);
  }
  return value.trim();
}

function optional(name: string, defaultValue: string): string {
  const value = process.env[name];
  if (!value || value.trim() === "") {
    return defaultValue;
  }
  return value.trim();
}

const nodeEnv = optional("NODE_ENV", "development");

export const env = {
  nodeEnv: nodeEnv,
  isProduction: nodeEnv === "production",
  port: Number(optional("PORT", "5000")),
  mongoUri: required("MONGODB_URI"),
  // The frontend address allowed to call this API (CORS). Comma-separate if more than one.
  clientUrls: optional("CLIENT_URL", "http://localhost:5173")
    .split(",")
    .map((url) => url.trim())
    .filter((url) => url.length > 0),
  collegeEmailDomain: optional("COLLEGE_EMAIL_DOMAIN", "gla.ac.in"),
};
