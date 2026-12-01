import postgres from "postgres";

let connection: ReturnType<typeof postgres> | undefined;

export function birthdayDb() {
  const url = process.env.BIRTHDAY_DATABASE_URL;
  if (!url) throw new Error("Missing BIRTHDAY_DATABASE_URL");
  return (connection ??= postgres(url, { max: 3, idle_timeout: 20 }));
}
