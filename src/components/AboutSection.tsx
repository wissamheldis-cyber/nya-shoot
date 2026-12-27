"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/site";

export function AboutSection() {
  return (
    <section
      id="a-propos"
      className="border-t border-black/[0.07] bg-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Top row — Alina Kovaleva editorial split with masked heading reveal */}
        <div className="grid gap-6 border-b border-black/[0.08] pb-12 md:grid-cols-12 md:items-end">
          <div className="overflow-hidden md:col-span-5">
            <motion.h2
              initial={{ y: "100%", opacity: 0 }}
              whileInView={{ y: "0%", opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl font-light tracking-[-0.03em] text-[#141413] sm:text-5xl"
            >
              À propos
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-7"
          >
            <p className="max-w-xl text-[15px] font-light leading-relaxed text-[#4A4843] sm:text-[17px]">
              {SITE_CONFIG.about.quote}
            </p>
          </motion.div>
        </div>

        {/* Asymmetric 2-column editorial body */}
        <div className="mt-14 grid gap-14 md:grid-cols-12 lg:gap-20">
          {/* Left column: authentic bio + discreet facts */}
          <div className="flex flex-col justify-between gap-12 md:col-span-6 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5 text-[14px] font-light leading-[1.8] text-[#4A4843] sm:text-[15px]"
            >
              {SITE_CONFIG.about.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    paragraph.startsWith("[À compléter")
                      ? "text-[#8A8780] italic"
                      : undefined
                  }
                >
                  {paragraph}
                </p>
              ))}
            </motion.div>

            <dl className="divide-y divide-black/[0.08] border-y border-black/[0.08]">
              {SITE_CONFIG.about.facts.map((fact, idx) => (
                <motion.div
                  key={fact.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex items-baseline justify-between gap-4 py-3.5 text-[13px]"
                >
                  <dt className="text-[11px] font-normal tracking-[0.16em] uppercase text-[#8A8780]">
                    {fact.label}
                  </dt>
                  <dd className="text-right font-normal text-[#141413]">
                    {fact.value}
                  </dd>
                </motion.div>
              ))}
            </dl>
          </div>

          {/* Right column: curtain-revealed editorial portrait + minimal Matériel spec list */}
          <div className="md:col-span-6 lg:col-span-6 lg:col-start-7">
            <motion.div
              initial={{ clipPath: "inset(14% 0% 0% 0%)", opacity: 0 }}
              whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[4/5] w-full max-w-[460px] overflow-hidden rounded-[16px] bg-[#F3F1EC]"
            >
              <Image
                src={SITE_CONFIG.about.portraitImage}
                alt="NYA SHOOT — Esthétique éditoriale à Paris"
                fill
                sizes="(max-width: 768px) 92vw, 460px"
                className="object-cover"
              />
            </motion.div>

            {/* Minimal Matériel colophon */}
            <div className="mt-10 max-w-[460px]">
              <p className="mb-4 text-[11px] font-normal tracking-[0.22em] uppercase text-[#8A8780]">
                Matériel
              </p>
              <dl className="divide-y divide-black/[0.08] border-y border-black/[0.08]">
                {SITE_CONFIG.about.gear.map((item, idx) => (
                  <motion.div
                    key={item.category}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="grid grid-cols-12 gap-3 py-3 text-[13px]"
                  >
                    <dt className="col-span-4 text-[11px] font-normal tracking-[0.12em] uppercase text-[#8A8780]">
                      {item.category}
                    </dt>
                    <dd
                      className={`col-span-8 text-right font-light ${
                        item.editable ? "text-[#78756E]" : "text-[#141413]"
                      }`}
                    >
                      {item.value}
                    </dd>
                  </motion.div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
