"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Award, ShieldCheck, ExternalLink } from "lucide-react";
import { CERTIFICATES } from "@/lib/data";
import { Certificate } from "@/types";
import CertificateModal from "./CertificateModal";

export default function Certificates() {
  const [active, setActive] = useState<Certificate | null>(null);

  return (
    <section id="certificates" className="relative py-28">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-2xl"
        >
          <span className="eyebrow-label">Pencapaian</span>
          <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
            Sertifikat & Penghargaan Akademik
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {CERTIFICATES.map((cert, i) => {
            const isAcademic = cert.type === "academic";
            const clickable = Boolean(cert.image);

            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                onClick={() => clickable && setActive(cert)}
                role={clickable ? "button" : undefined}
                tabIndex={clickable ? 0 : undefined}
                onKeyDown={(e) => {
                  if (clickable && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    setActive(cert);
                  }
                }}
                className={`glass-card glass-card-hover flex flex-col rounded-3xl p-7 ${
                  clickable ? "cursor-pointer" : ""
                } ${
                  isAcademic
                    ? "border-gold-500/20 shadow-glow-gold"
                    : ""
                }`}
              >
                {cert.image && (
                  <div className="relative mb-5 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10">
                    <Image
                      src={cert.image}
                      alt={`Thumbnail sertifikat ${cert.title}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                )}

                <div
                  className={`mb-4 flex h-11 w-11 items-center justify-center rounded-full ${
                    isAcademic
                      ? "bg-gradient-to-br from-gold-400 to-gold-600 text-base-950"
                      : "bg-cyan-glow/10 text-cyan-glow"
                  }`}
                >
                  {isAcademic ? (
                    <Award className="h-5 w-5" />
                  ) : (
                    <ShieldCheck className="h-5 w-5" />
                  )}
                </div>

                <span
                  className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${
                    isAcademic ? "text-gold-400" : "text-cyan-glow/80"
                  }`}
                >
                  {isAcademic ? "Pencapaian Akademik" : "Sertifikat Profesional"}
                </span>

                <h3 className="mt-3 font-display text-base font-bold leading-snug text-white">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-gray-400">
                  {cert.issuer} &middot; {cert.date}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-500">
                  {cert.description}
                </p>

                {clickable && (
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-glow">
                    Lihat Detail
                    <ExternalLink className="h-3 w-3" />
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      <CertificateModal certificate={active} onClose={() => setActive(null)} />
    </section>
  );
}
