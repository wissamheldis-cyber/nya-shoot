"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

const CONTACT_CHANNELS = [
  {
    label: "WhatsApp",
    value: "Écrire directement",
    href: SITE_CONFIG.whatsappUrl,
    external: true,
  },
  {
    label: "E-mail",
    value: SITE_CONFIG.email,
    href: `mailto:${SITE_CONFIG.email}?subject=Demande%20de%20shooting%20%E2%80%94%20NYA%20SHOOT`,
    external: false,
  },
  {
    label: "Instagram",
    value: SITE_CONFIG.handle,
    href: SITE_CONFIG.instagramUrl,
    external: true,
  },
];

export function ContactSection() {
  return (
    <section
      id="contact"
      className="border-t border-black/[0.07] bg-[#F8F7F4] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid gap-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <p className="text-[11px] font-normal tracking-[0.22em] uppercase text-[#8A8780]">
              Contact
            </p>
            <div className="mt-5 overflow-hidden">
              <motion.h2
                initial={{ y: "100%", opacity: 0 }}
                whileInView={{ y: "0%", opacity: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-3xl font-light leading-[1.15] tracking-[-0.025em] text-[#141413] sm:text-5xl"
              >
                Un projet, un shooting ou un événement à photographier ?
              </motion.h2>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-md text-[14px] font-light leading-relaxed text-[#66645F]"
            >
              Basée à Paris, disponible en Île-de-France et sur déplacement.
              Réponse rapide par WhatsApp ou e-mail.
            </motion.p>
          </div>

          <div className="md:col-span-6 lg:col-span-5 lg:col-start-8">
            <div className="divide-y divide-black/[0.1] border-y border-black/[0.1]">
              {CONTACT_CHANNELS.map((channel, idx) => (
                <motion.a
                  key={channel.label}
                  href={channel.href}
                  target={channel.external ? "_blank" : undefined}
                  rel={channel.external ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.09,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex items-center justify-between gap-4 py-5 transition-opacity hover:opacity-65"
                >
                  <div>
                    <span className="block text-[11px] font-normal tracking-[0.18em] uppercase text-[#8A8780]">
                      {channel.label}
                    </span>
                    <span className="mt-1 block text-[17px] font-normal tracking-[-0.01em] text-[#141413] sm:text-[19px]">
                      {channel.value}
                    </span>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 stroke-[1.25] text-[#141413] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
