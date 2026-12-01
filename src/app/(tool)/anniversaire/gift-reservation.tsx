"use client";

import { useId, useRef } from "react";
import EntryForm from "./entry-form";
import styles from "./wishlist.module.css";

export default function GiftReservation({ giftId, name }: { giftId: string; name: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  return <>
    <button type="button" className={styles.choose} onClick={() => dialog.current?.showModal()}>
      Choisir <span className="sr-only">{name}</span>
    </button>
    <dialog ref={dialog} aria-labelledby={titleId} className={styles.dialog}>
      <div className={styles.dialogHeader}>
        <h3 id={titleId}>{name}</h3>
        <button type="button" aria-label="Fermer" onClick={() => dialog.current?.close()}>×</button>
      </div>
      <EntryForm giftId={giftId} />
    </dialog>
  </>;
}
