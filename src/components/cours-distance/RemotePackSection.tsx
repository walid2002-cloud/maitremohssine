"use client";

import { motion } from "framer-motion";
import { useCopy } from "@/context/LanguageContext";

export default function RemotePackSection() {
  const t = useCopy().remotePage.packSection;

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
      <h2 className="text-center text-2xl font-black sm:text-3xl">{t.title}</h2>
      <p className="mx-auto mt-2 max-w-xl text-center text-sm text-white/50 sm:text-base">{t.subtitle}</p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-3 sm:gap-5">
        {t.cards.map((card, i) => (
          <motion.li
            key={card.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: i * 0.06 }}
            className="flex flex-col rounded-2xl border border-gold/20 bg-gradient-to-b from-white/[0.06] to-transparent p-5 sm:p-6"
          >
            {card.badge ? (
              <span className="w-fit rounded-full bg-gold/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold">
                {card.badge}
              </span>
            ) : null}
            <h3 className="mt-3 text-lg font-black text-white sm:text-xl">{card.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-white/65">{card.description}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}