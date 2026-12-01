import type { Metadata } from "next";
import Inbox from "./inbox";

export const metadata: Metadata = { title: "Messages d’anniversaire", robots: { index: false, follow: false } };

export default function BirthdayInboxPage() {
  return <section className="mx-auto w-full max-w-2xl space-y-5 px-gutter py-12" data-clarity-mask="true">
    <h1 className="text-4xl font-semibold">Les mots du 10 décembre</h1>
    <Inbox />
  </section>;
}
