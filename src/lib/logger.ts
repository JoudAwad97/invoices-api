type Level = "info" | "warn" | "error";

export function log(level: Level, message: string, fields: Record<string, unknown> = {}) {
  const line = { ts: new Date().toISOString(), level, message, ...fields };
  console.log(JSON.stringify(line));
}
