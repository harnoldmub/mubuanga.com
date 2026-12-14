"use client";

import { useMemo, useState } from "react";

type AppointmentStatus = "Confirmé" | "En attente" | "Terminé" | "Annulé";
type EventStatus = "Nouveau" | "En étude" | "Devis envoyé";

type DemoAppointment = {
  id: string;
  client: string;
  phone: string;
  service: string;
  category: "Coiffure" | "Onglerie" | "Soins" | "Mèches";
  date: string;
  time: string;
  practitioner: string;
  priceUsd: number;
  status: AppointmentStatus;
};

type DemoEventRequest = {
  id: string;
  organization: string;
  contact: string;
  eventType: string;
  guests: string;
  targetDate: string;
  budget: string;
  status: EventStatus;
};

const INITIAL_APPOINTMENTS: DemoAppointment[] = [
  {
    id: "RDV-2041",
    client: "Ornella K.",
    phone: "+243 81 402 18 90",
    service: "Pose lace frontal & styling",
    category: "Coiffure",
    date: "Aujourd'hui",
    time: "10:30",
    practitioner: "Grâce M.",
    priceUsd: 85,
    status: "Confirmé",
  },
  {
    id: "RDV-2042",
    client: "Chancelle N.",
    phone: "+243 99 714 55 12",
    service: "Manucure gel + nail art",
    category: "Onglerie",
    date: "Aujourd'hui",
    time: "11:45",
    practitioner: "Bénédicte L.",
    priceUsd: 45,
    status: "En attente",
  },
  {
    id: "RDV-2043",
    client: "Merveille B.",
    phone: "+243 82 330 41 09",
    service: "Soin visage éclat Gombe",
    category: "Soins",
    date: "Aujourd'hui",
    time: "14:00",
    practitioner: "Sarah T.",
    priceUsd: 65,
    status: "Confirmé",
  },
  {
    id: "RDV-2044",
    client: "Déborah M.",
    phone: "+243 85 910 22 74",
    service: "Pack mèches Raw Hair 22\"",
    category: "Mèches",
    date: "Aujourd'hui",
    time: "15:30",
    practitioner: "Grâce M.",
    priceUsd: 240,
    status: "Terminé",
  },
  {
    id: "RDV-2045",
    client: "Priscille T.",
    phone: "+243 81 605 77 33",
    service: "Pédicure spa & semi-permanent",
    category: "Onglerie",
    date: "Demain",
    time: "09:30",
    practitioner: "Bénédicte L.",
    priceUsd: 50,
    status: "En attente",
  },
  {
    id: "RDV-2046",
    client: "Nadine L.",
    phone: "+243 97 218 04 61",
    service: "Brushing & soin kératine",
    category: "Coiffure",
    date: "Demain",
    time: "13:00",
    practitioner: "Grâce M.",
    priceUsd: 70,
    status: "Confirmé",
  },
];

const INITIAL_EVENTS: DemoEventRequest[] = [
  {
    id: "EVT-108",
    organization: "Maison Kivu",
    contact: "Patrick K.",
    eventType: "Lancement de collection & cocktail",
    guests: "180 personnes",
    targetDate: "18 Jan 2027",
    budget: "15 000 $",
    status: "En étude",
  },
  {
    id: "EVT-109",
    organization: "Kinshasa Tech Forum",
    contact: "Cédric M.",
    eventType: "Soirée de gala & scénographie",
    guests: "320 personnes",
    targetDate: "04 Fév 2027",
    budget: "28 000 $",
    status: "Nouveau",
  },
  {
    id: "EVT-110",
    organization: "Fondation Étoile",
    contact: "clarisse@fondation-etoile.org",
    eventType: "Dîner caritatif & captation film",
    guests: "120 personnes",
    targetDate: "22 Fév 2027",
    budget: "12 500 $",
    status: "Devis envoyé",
  },
];

const SLOTS = [
  { time: "09:30", staff: "Grâce M.", label: "Libre", busy: false },
  { time: "10:30", staff: "Grâce M.", label: "Ornella K. — Lace frontal", busy: true },
  { time: "11:45", staff: "Bénédicte L.", label: "Chancelle N. — Onglerie", busy: true },
  { time: "14:00", staff: "Sarah T.", label: "Merveille B. — Soin visage", busy: true },
  { time: "15:30", staff: "Grâce M.", label: "Déborah M. — Mèches 22\"", busy: true },
  { time: "17:00", staff: "Sarah T.", label: "Libre", busy: false },
] as const;

const STATUS_STYLE: Record<AppointmentStatus, string> = {
  Confirmé: "border-ink bg-ink text-white",
  "En attente": "border-accent bg-accent/10 text-accent",
  Terminé: "border-border bg-paper text-muted-aa",
  Annulé: "border-border bg-white text-muted-aa line-through",
};

const EVENT_STATUS_STYLE: Record<EventStatus, string> = {
  Nouveau: "border-accent bg-accent text-white",
  "En étude": "border-ink bg-ink text-white",
  "Devis envoyé": "border-border bg-paper text-ink",
};

export default function AmcrosBackofficeDemo() {
  const [tab, setTab] = useState<"rdv" | "events" | "planning">("rdv");
  const [appointments, setAppointments] = useState<DemoAppointment[]>(INITIAL_APPOINTMENTS);
  const [events, setEvents] = useState<DemoEventRequest[]>(INITIAL_EVENTS);
  const [filter, setFilter] = useState<string>("Tous");
  const [query, setQuery] = useState("");

  const filteredAppointments = useMemo(() => {
    return appointments.filter((a) => {
      if (filter !== "Tous" && a.status !== filter) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          a.client.toLowerCase().includes(q) ||
          a.service.toLowerCase().includes(q) ||
          a.id.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [appointments, filter, query]);

  const cycleAppointmentStatus = (id: string) => {
    const order: AppointmentStatus[] = ["En attente", "Confirmé", "Terminé", "Annulé"];
    setAppointments((prev) =>
      prev.map((a) => {
        if (a.id !== id) return a;
        const next = order[(order.indexOf(a.status) + 1) % order.length];
        return { ...a, status: next };
      }),
    );
  };

  const cycleEventStatus = (id: string) => {
    const order: EventStatus[] = ["Nouveau", "En étude", "Devis envoyé"];
    setEvents((prev) =>
      prev.map((ev) => {
        if (ev.id !== id) return ev;
        const next = order[(order.indexOf(ev.status) + 1) % order.length];
        return { ...ev, status: next };
      }),
    );
  };

  const confirmedCount = appointments.filter((a) => a.status === "Confirmé").length;
  const pendingCount = appointments.filter((a) => a.status === "En attente").length;
  const totalRevenue = appointments
    .filter((a) => a.status !== "Annulé")
    .reduce((acc, a) => acc + a.priceUsd, 0);

  return (
    <div className="border border-ink bg-white">
      {/* Barre supérieure du back-office */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-ink px-5 py-4 text-white">
        <div className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold tracking-[-0.01em]">
              Amcros Back-Office, Gombe, Kinshasa
            </p>
            <p className="text-[11px] text-white/60">
              Aperçu interactif — Données fictives de démonstration
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1 border border-ink-line bg-ink-raised p-1 text-xs">
          {(
            [
              { id: "rdv", label: "Rendez-vous Institut" },
              { id: "events", label: "Demandes Events" },
              { id: "planning", label: "Créneaux du jour" },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3 py-1.5 font-medium transition-colors ${
                tab === t.id ? "bg-white text-ink" : "text-white/70 hover:text-white"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 border-b border-border bg-paper sm:grid-cols-4">
        <div className="border-b border-r border-border p-4 sm:border-b-0">
          <p className="eyebrow">Rendez-vous</p>
          <p className="mt-1.5 text-2xl font-semibold tabular-nums text-ink">
            {appointments.length}
          </p>
        </div>
        <div className="border-b border-border p-4 sm:border-b-0 sm:border-r">
          <p className="eyebrow">Confirmés</p>
          <p className="mt-1.5 text-2xl font-semibold tabular-nums text-ink">{confirmedCount}</p>
        </div>
        <div className="border-r border-border p-4">
          <p className="eyebrow">À valider</p>
          <p className="mt-1.5 text-2xl font-semibold tabular-nums text-accent">{pendingCount}</p>
        </div>
        <div className="p-4">
          <p className="eyebrow">Volume estimé</p>
          <p className="mt-1.5 text-2xl font-semibold tabular-nums text-ink">{totalRevenue} $</p>
        </div>
      </div>

      {/* Contenu selon onglet */}
      {tab === "rdv" && (
        <div className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
            <div className="flex flex-wrap gap-1.5">
              {["Tous", "Confirmé", "En attente", "Terminé", "Annulé"].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setFilter(s)}
                  className={`border px-2.5 py-1 text-xs font-medium transition-colors ${
                    filter === s
                      ? "border-ink bg-ink text-white"
                      : "border-border bg-white text-muted-aa hover:border-ink hover:text-ink"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher cliente ou soin..."
              className="w-full border border-border bg-paper px-3 py-1.5 text-xs text-ink placeholder:text-muted-aa focus:border-ink sm:w-56"
            />
          </div>

          <div className="overflow-x-auto border border-border">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border bg-paper text-[11px] text-muted-aa">
                <tr>
                  <th className="px-3.5 py-2.5 font-medium">Réf.</th>
                  <th className="px-3.5 py-2.5 font-medium">Cliente</th>
                  <th className="px-3.5 py-2.5 font-medium">Prestation</th>
                  <th className="px-3.5 py-2.5 font-medium">Créneau</th>
                  <th className="px-3.5 py-2.5 font-medium">Praticienne</th>
                  <th className="px-3.5 py-2.5 font-medium">Tarif</th>
                  <th className="px-3.5 py-2.5 font-medium text-right">Statut (clic)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredAppointments.map((rdv) => (
                  <tr key={rdv.id} className="hover:bg-paper/60">
                    <td className="px-3.5 py-3 font-mono text-[11px] text-muted-aa">{rdv.id}</td>
                    <td className="px-3.5 py-3">
                      <p className="font-semibold text-ink">{rdv.client}</p>
                      <p className="text-[11px] text-muted-aa">{rdv.phone}</p>
                    </td>
                    <td className="px-3.5 py-3">
                      <p className="font-medium text-ink">{rdv.service}</p>
                      <p className="text-[11px] text-muted-aa">{rdv.category}</p>
                    </td>
                    <td className="px-3.5 py-3 tabular-nums text-ink">
                      {rdv.date}, {rdv.time}
                    </td>
                    <td className="px-3.5 py-3 text-muted-aa">{rdv.practitioner}</td>
                    <td className="px-3.5 py-3 font-semibold tabular-nums text-ink">
                      {rdv.priceUsd} $
                    </td>
                    <td className="px-3.5 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => cycleAppointmentStatus(rdv.id)}
                        className={`inline-block border px-2.5 py-1 text-[11px] font-medium transition-opacity hover:opacity-80 ${STATUS_STYLE[rdv.status]}`}
                      >
                        {rdv.status}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[11px] text-muted-aa">
            Astuce : cliquez sur un statut pour simuler la validation ou le changement d&apos;état en direct.
          </p>
        </div>
      )}

      {tab === "events" && (
        <div className="p-5">
          <div className="overflow-x-auto border border-border">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border bg-paper text-[11px] text-muted-aa">
                <tr>
                  <th className="px-3.5 py-2.5 font-medium">Réf.</th>
                  <th className="px-3.5 py-2.5 font-medium">Organisation</th>
                  <th className="px-3.5 py-2.5 font-medium">Type d&apos;événement</th>
                  <th className="px-3.5 py-2.5 font-medium">Volume</th>
                  <th className="px-3.5 py-2.5 font-medium">Date cible</th>
                  <th className="px-3.5 py-2.5 font-medium">Budget</th>
                  <th className="px-3.5 py-2.5 font-medium text-right">Statut (clic)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {events.map((ev) => (
                  <tr key={ev.id} className="hover:bg-paper/60">
                    <td className="px-3.5 py-3 font-mono text-[11px] text-muted-aa">{ev.id}</td>
                    <td className="px-3.5 py-3">
                      <p className="font-semibold text-ink">{ev.organization}</p>
                      <p className="text-[11px] text-muted-aa">{ev.contact}</p>
                    </td>
                    <td className="px-3.5 py-3 font-medium text-ink">{ev.eventType}</td>
                    <td className="px-3.5 py-3 text-muted-aa">{ev.guests}</td>
                    <td className="px-3.5 py-3 tabular-nums text-ink">{ev.targetDate}</td>
                    <td className="px-3.5 py-3 font-semibold tabular-nums text-ink">{ev.budget}</td>
                    <td className="px-3.5 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => cycleEventStatus(ev.id)}
                        className={`inline-block border px-2.5 py-1 text-[11px] font-medium transition-opacity hover:opacity-80 ${EVENT_STATUS_STYLE[ev.status]}`}
                      >
                        {ev.status}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === "planning" && (
        <div className="grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-3">
          {SLOTS.map((slot) => (
            <div
              key={slot.time + slot.staff}
              className={`border p-3.5 ${
                slot.busy ? "border-ink bg-paper" : "border-border bg-white"
              }`}
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold tabular-nums text-ink">{slot.time}</span>
                <span className="text-muted-aa">{slot.staff}</span>
              </div>
              <p
                className={`mt-2 text-xs font-medium ${
                  slot.busy ? "text-ink" : "text-accent"
                }`}
              >
                {slot.label}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
