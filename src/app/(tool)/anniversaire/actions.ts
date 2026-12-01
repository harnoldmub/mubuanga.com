"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { gifts } from "@/data/gifts";
import { birthdayDb } from "@/lib/birthday-db";

export async function leaveBirthdayEntry(giftId: string | null, _state: string, form: FormData) {
  if (giftId !== null && !gifts.some(([id]) => id === giftId)) return "Cadeau introuvable.";
  if (form.get("website")) return "L’envoi a échoué.";
  const identity = form.get("identity");
  const name = String(form.get("name") ?? "").trim();
  const message = String(form.get("message") ?? "").trim();
  if (identity !== "anonymous" && identity !== "signed") return "Choisis si tu veux signer.";
  if (identity === "signed" && (!name || name.length > 80)) return "Indique un prénom de 80 caractères maximum.";
  if (message.length > 2000 || (!giftId && !message)) return "Écris un message de 1 à 2 000 caractères.";
  const author = identity === "signed" ? name : null;

  try {
    const sql = birthdayDb();
    const rows = await sql`
      INSERT INTO birthday_entries (gift_id, author, message)
      VALUES (${giftId}, ${author}, ${message || null})
      ON CONFLICT (gift_id) DO NOTHING
      RETURNING id
    `;
    if (!rows.length) return "Ce cadeau vient d’être réservé. Tu peux choisir un autre cadeau.";
  } catch {
    return "L’envoi est momentanément indisponible. Réessaie dans un instant.";
  }

  revalidatePath("/anniversaire");
  if (giftId) redirect("/anniversaire?merci=cadeau#main");
  return "success";
}
