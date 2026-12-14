"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

import { getProject } from "@/data/projects";
import { services } from "@/data/site";
import { trackEvent } from "@/lib/analytics";

export default function HomeExpertises() {
  const [openId, setOpenId] = useState<string>(services[0].id);

  return (
    <section className="bg-white py-20 lg:py-28" aria-labelledby="expertises-title">
      <div className="shell">
        <div className="mx-auto max-w-[40rem] pb-12 text-center">
          <h2 id="expertises-title" className="text-title font-semibold text-ink">
            Comment puis-je vous accompagner&nbsp;?
          </h2>
          <Link href="/services" className="link mt-4 inline-block text-[1.0625rem]">
            Voir le détail des services
          </Link>
        </div>

        <div className="border-t border-border">
          {services.map((service) => {
            const isOpen = openId === service.id;
            const examples = service.examples
              .map((slug) => getProject(slug))
              .filter((p): p is NonNullable<typeof p> => Boolean(p));

            return (
              <div key={service.id} className="border-b border-border">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? "" : service.id)}
                  aria-expanded={isOpen}
                  className="grid-12 w-full items-baseline py-6 text-left lg:py-7"
                >
                  <span className="col-span-5 text-heading font-semibold text-ink md:col-span-11 lg:col-span-5">
                    {service.title}
                  </span>
                  <span className="col-span-6 hidden text-muted lg:col-span-6 lg:block">
                    {service.lead}
                  </span>
                  <span aria-hidden="true" className="col-span-1 text-right text-2xl font-light leading-none text-accent">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ type: "spring", bounce: 0, duration: 0.32 }}
                      className="overflow-hidden"
                    >
                      <div className="grid-12 pb-8 pt-2">
                        <div className="col-span-6 md:col-span-12 lg:col-span-6">
                          <p className="text-sm leading-relaxed text-muted-aa lg:hidden">
                            {service.lead}
                          </p>
                          <p className="mt-2 text-base leading-relaxed text-ink/85 lg:mt-0">
                            {service.body}
                          </p>

                          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                            {service.deliverables.map((item) => (
                              <li key={item} className="text-ink">
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="col-span-6 mt-6 flex flex-col justify-between gap-6 md:col-span-12 lg:col-span-4 lg:col-start-9 lg:mt-0 lg:items-end">
                          {examples.length > 0 && (
                            <div className="w-full lg:text-right">
                              <p className="text-sm text-muted">Réalisations associées</p>
                              <div className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1 lg:justify-end">
                                {examples.map((proj) => (
                                  <Link key={proj.slug} href={`/projets/${proj.slug}`} className="link">
                                    {proj.name}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          )}

                          <Link
                            href={`/contact?service=${service.id}`}
                            onClick={() =>
                              trackEvent("cta_start_project", {
                                source: "home_expertise",
                                service: service.id,
                              })
                            }
                            className="btn-primary"
                          >
                            Discuter de ce besoin
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
