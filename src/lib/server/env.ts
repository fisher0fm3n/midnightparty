import "server-only";

// Server settings, all from the environment (see .env.example).

const read = (name: string) => (process.env[name] || "").trim();

export const env = {
  // The Midnight Party service in NMT-API (routes/midnight_party.js), up to /midnightparty.
  apiUrl: () => (read("MIDNIGHTPARTY_API_URL") || "http://localhost:3001/midnightparty").replace(/\/+$/, ""),
  // Sent as x-api-key, when the service asks for one (its MIDNIGHTPARTY_API_KEY).
  apiKey: () => read("MIDNIGHTPARTY_API_KEY"),
};

export function isSecureRequest(req: Request) {
  const proto = req.headers.get("x-forwarded-proto") || new URL(req.url).protocol.replace(":", "");
  return proto === "https";
}
