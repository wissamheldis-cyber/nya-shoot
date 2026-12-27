"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  MessageCircle,
  Mail,
  Instagram,
  ArrowUpRight,
  Send,
  MapPin,
} from "lucide-react";
import { SERVICES, SITE_CONFIG, type ServiceCategoryId } from "@/data/site";

export function ContactSection() {
  const [selectedService, setSelectedService] =
    useState<ServiceCategoryId>("mariage");
  const [projectDate, setProjectDate] = useState("");
  const [details, setDetails] = useState("");

  const serviceLabel =
    SERVICES.find((s) => s.id === selectedService)?.label ?? "Shooting";

  const compiledMessage = [
    `Bonjour NYA SHOOT,`,
    `Je souhaite réserver / demander un devis pour une prestation ${serviceLabel}.`,
    projectDate ? `Date envisagée : ${projectDate}` : null,
    details.trim() ? `Détails : ${details.trim()}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    `Demande de shooting — ${serviceLabel} (NYA SHOOT)`
  )}&body=${encodeURIComponent(compiledMessage)}`;

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 bg-[#070707] border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-8"
          >
            <div>
              <p className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-[0.26em] text-white/50 mb-3">
                04 — CONTACT & RÉSERVATIONS
              </p>
              <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#F7F6F3]">
                Parlons de votre prochain shoot.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-white/65 leading-relaxed max-w-lg">
                Disponible à Paris, en Île-de-France et en déplacement. Réponse
                rapide directement sur WhatsApp, par e-mail ou via Instagram.
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-3">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-[20px] border border-white/15 bg-white/[0.04] p-5 hover:bg-[#F7F6F3] hover:text-[#070707] transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 group-hover:bg-black/10 transition-colors">
                    <MessageCircle className="w-5 h-5" />
                  </span>
                  <div>
                    <span className="block font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-[0.2em] opacity-60">
                      RÉPONSE RAPIDE · DIRECT
                    </span>
                    <span className="block font-[family-name:var(--font-syne)] text-lg font-bold">
                      WhatsApp Professionnel
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="group flex items-center justify-between rounded-[20px] border border-white/15 bg-white/[0.04] p-5 hover:bg-[#F7F6F3] hover:text-[#070707] transition-all duration-300"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 group-hover:bg-black/10 transition-colors shrink-0">
                    <Mail className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-[0.2em] opacity-60">
                      DEVIS & BRIEF PROJET
                    </span>
                    <span className="block font-[family-name:var(--font-syne)] text-base sm:text-lg font-bold truncate">
                      {SITE_CONFIG.email}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-[20px] border border-white/15 bg-white/[0.04] p-5 hover:bg-[#F7F6F3] hover:text-[#070707] transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 group-hover:bg-black/10 transition-colors">
                    <Instagram className="w-5 h-5" />
                  </span>
                  <div>
                    <span className="block font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-[0.2em] opacity-60">
                      PORTFOLIO & STORIES
                    </span>
                    <span className="block font-[family-name:var(--font-syne)] text-lg font-bold">
                      Instagram {SITE_CONFIG.handle}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <div className="flex items-center gap-2 font-[family-name:var(--font-jetbrains-mono)] text-xs text-white/50">
              <MapPin className="w-4 h-4" />
              <span>{SITE_CONFIG.location} · Disponible pour déplacements</span>
            </div>
          </motion.div>

          {/* Right Quick Booking Brief Builder (Zero-backend, instant Email/WhatsApp) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-6 rounded-[24px] border border-white/12 bg-[#0d0d0f] p-6 sm:p-8 space-y-6"
          >
            <div className="border-b border-white/10 pb-4">
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-[0.24em] text-white/45">
                BRIEF EXPRESS
              </span>
              <h3 className="font-[family-name:var(--font-syne)] text-xl sm:text-2xl font-bold text-[#F7F6F3] mt-1">
                Préparer votre demande de devis
              </h3>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-[0.2em] text-white/55 mb-2">
                  Type de prestation
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {SERVICES.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSelectedService(s.id)}
                      className={`rounded-xl px-3 py-2.5 text-xs font-[family-name:var(--font-jetbrains-mono)] uppercase tracking-[0.14em] border transition-all cursor-pointer ${
                        selectedService === s.id
                          ? "bg-[#F7F6F3] text-[#070707] border-[#F7F6F3] font-semibold"
                          : "bg-white/[0.03] text-white/75 border-white/12 hover:border-white/35"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-date"
                  className="block font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-[0.2em] text-white/55 mb-2"
                >
                  Date souhaitée (optionnel)
                </label>
                <input
                  id="booking-date"
                  type="text"
                  value={projectDate}
                  onChange={(e) => setProjectDate(e.target.value)}
                  placeholder="Ex : Samedi 14 juin, Paris 8e"
                  className="w-full rounded-xl border border-white/15 bg-black/50 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/50"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-details"
                  className="block font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-[0.2em] text-white/55 mb-2"
                >
                  Votre projet en quelques lignes
                </label>
                <textarea
                  id="booking-details"
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Ambiance souhaitée, durée, nombre de personnes, photo et/ou vidéo..."
                  className="w-full rounded-xl border border-white/15 bg-black/50 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/50 resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F7F6F3] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#070707] hover:bg-white transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                  Envoyer par e-mail
                </a>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-white/10 transition-all"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Ouvrir WhatsApp
                </a>
              </div>

              <p className="text-[11px] text-white/40 leading-relaxed">
                Aucune donnée n&apos;est stockée sur ce site : votre demande est
                directement ouverte dans votre messagerie ou WhatsApp, en toute
                confidentialité.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
