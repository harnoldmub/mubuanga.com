"use client";

import { useFormState } from "react-dom";
import { gifts } from "@/data/gifts";
import { readInbox } from "./actions";

export default function Inbox() {
  const [state, action] = useFormState(readInbox, {});
  if (state.entries) return state.entries.length ? <ul className="space-y-4">
    {state.entries.map(({ id, gift_id, author, message }) => <li key={id} className="rounded-xl border border-ink/20 p-4">
      <p className="font-semibold">{author ?? "Anonyme"}</p>
      {gift_id && <p className="text-sm">{gifts.find(([gift]) => gift === gift_id)?.[1] ?? gift_id}</p>}
      {message && <p className="mt-2 whitespace-pre-wrap break-words">{message}</p>}
    </li>)}
  </ul> : <p>Aucun message ni cadeau pour le moment.</p>;
  return <form action={action} className="grid gap-3">
    <label className="grid gap-1">
      Code d’accès
      <input type="password" name="password" autoComplete="current-password" required className="rounded-lg border border-ink/25 p-2" />
    </label>
    {state.error && <p role="alert">{state.error}</p>}
    <button className="w-fit rounded-full bg-ink px-5 py-2 text-paper">Ouvrir les messages</button>
  </form>;
}
