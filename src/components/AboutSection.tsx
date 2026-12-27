"use client";

import Image from "next/image";
import { SITE_CONFIG } from "@/data/site";

export function AboutSection() {
  return (
    <section
      id="a-propos"
      className="border-t border-black/[0.07] bg-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Top row — Alina Kovaleva editorial split */}
        <div className="grid gap-6 border-b border-black/[0.08] pb-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-5">
            <h2 className="font-display text-4xl font-light tracking-[-0.03em] text-[#141413] sm:text-5xl">
              À propos
            </h2>
          </div>
          <div className="md:col-span-7">
            <p className="max-w-xl text-[15px] font-light leading-relaxed text-[#4A4843] sm:text-[17px]">
              {SITE_CONFIG.about.quote}
            </p>
          </div>
        </div>

        {/* Asymmetric 2-column editorial body */}
        <div className="mt-14 grid gap-14 md:grid-cols-12 lg:gap-20">
          {/* Left column: authentic bio + discreet facts */}
          <div className="flex flex-col justify-between gap-12 md:col-span-6 lg:col-span-5">
            <div className="space-y-5 text-[14px] font-light leading-[1.8] text-[#4A4843] sm:text-[15px]">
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
            </div>

            <dl className="divide-y divide-black/[0.08] border-y border-black/[0.08]">
              {SITE_CONFIG.about.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-baseline justify-between gap-4 py-3.5 text-[13px]"
                >
                  <dt className="text-[11px] font-normal tracking-[0.16em] uppercase text-[#8A8780]">
                    {fact.label}
                  </dt>
                  <dd className="text-right font-normal text-[#141413]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right column: editorial portrait + minimal Matériel spec list */}
          <div className="md:col-span-6 lg:col-span-6 lg:col-start-7">
            <div className="relative aspect-[4/5] w-full max-w-[460px] overflow-hidden rounded-[16px] bg-[#F3F1EC]">
              <Image
                src={SITE_CONFIG.about.portraitImage}
                alt="NYA SHOOT — Esthétique éditoriale à Paris"
                fill
                sizes="(max-width: 768px) 92vw, 460px"
                className="object-cover"
              />
            </div>

            {/* Minimal Matériel colophon */}
            <div className="mt-10 max-w-[460px]">
              <p className="mb-4 text-[11px] font-normal tracking-[0.22em] uppercase text-[#8A8780]">
                Matériel
              </p>
              <dl className="divide-y divide-black/[0.08] border-y border-black/[0.08]">
                {SITE_CONFIG.about.gear.map((item) => (
                  <div
                    key={item.category}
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
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
