import "server-only"; // the key must never reach the browser
import { createClient } from "@indrava/sdk";

export function indrava() {
  const token = process.env.INDRAVA_API_KEY;
  if (!token) throw new Error("INDRAVA_API_KEY is not set");
  return createClient({
    token,
    baseUrl: process.env.INDRAVA_BASE_URL ?? "https://api.indrava.net",
  });
}
