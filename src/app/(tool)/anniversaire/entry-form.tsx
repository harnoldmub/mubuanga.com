"use client";

import { useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { leaveBirthdayEntry } from "./actions";

const field = "w-full rounded-lg border border-ink/25 bg-white px-3 py-2 text-ink";

function Submit({ giftId }: { giftId: string | null }) {
  const { pending } = useFormStatus();
  return <button disabled={pending} className="w-fit rounded-full bg-ink px-5 py-2.5 text-paper disabled:opacity-50">
    {pending ? "Envoi…" : giftId ? "Confirmer le choix" : "Envoyer mon message"}
  </button>;
}

export default function EntryForm({ giftId }: { giftId: string | null }) {
  const [identity, setIdentity] = useState("anonymous");
  const [state, action] = useFormState(leaveBirthdayEntry.bind(null, giftId), "");
  if (state === "success") {
    return <p role="status">{giftId ? "Merci ! Ton cadeau est réservé." : "Merci ! Ton message est enregistré pour le 10 décembre."}</p>;
  }
  return <form action={action} data-clarity-mask="true" className="grid gap-3 text-sm">
    <label className="grid gap-1">
      Comment veux-tu participer ?
      <select className={field} name="identity" value={identity} onChange={(event) => setIdentity(event.target.value)}>
        <option value="anonymous">Je souhaite rester anonyme</option>
        <option value="signed">Je signe avec mon prénom</option>
      </select>
    </label>
    {identity === "signed" && <label className="grid gap-1">
      Prénom <input name="name" autoComplete="given-name" maxLength={80} required className={field} />
    </label>}
    <label className="grid gap-1">
      {giftId ? "Un petit mot pour le 10 décembre (facultatif)" : "Ton message"}
      <textarea name="message" rows={3} maxLength={2000} required={!giftId} className={field} />
    </label>
    <div hidden><label>Site web<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    {state && <p role="alert">{state}</p>}
    <Submit giftId={giftId} />
  </form>;
}
