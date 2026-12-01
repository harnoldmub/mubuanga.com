"use server";

import { createHash, timingSafeEqual } from "node:crypto";
import { birthdayDb } from "@/lib/birthday-db";

export type Entry = { id: string; gift_id: string | null; author: string | null; message: string | null };
type Inbox = { entries?: Entry[]; error?: string };

export async function readInbox(_state: Inbox, form: FormData): Promise<Inbox> {
  const secret = process.env.BIRTHDAY_ADMIN_TOKEN;
  const password = String(form.get("password") ?? "");
  const digest = (value: string) => createHash("sha256").update(value).digest();
  if (!secret || !timingSafeEqual(digest(secret), digest(password))) return { error: "Accès refusé." };

  try {
    const sql = birthdayDb();
    const entries = await sql<Entry[]>`
      SELECT id::text, gift_id, author, message FROM birthday_entries ORDER BY id DESC
    `;
    return { entries };
  } catch {
    return { error: "Les messages sont momentanément indisponibles." };
  }
}
