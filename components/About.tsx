"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Code2,
  Layers,
  FileCode2,
  Braces,
  FlaskConical,
  Database,
} from "lucide-react";
import CountUp from "./CountUp";

const STATS = [
  { value: 5, suffix: "", label: "Proyek Enterprise" },
  { value: 7, suffix: "+", label: "Teknologi Inti" },
  { value: 2, suffix: "", label: "Sertifikat Profesional" },
  { value: 2, suffix: "", label: "Peringkat IPK Terbaik" },
];

const SKILLS = [
  { name: "React", icon: Code2 },
  { name: "Next.js", icon: Layers },
  { name: "Tailwind CSS", icon: FileCode2 },
  { name: "JavaScript", icon: Braces },
  { name: "Python", icon: FlaskConical },
  { name: "Flask", icon: FlaskConical },
  { name: "MySQL / MariaDB", icon: Database },
];

const VALUES = [
  {
    title: "Pixel-Perfect Design",
    desc: "Setiap komponen disusun dengan presisi visual yang konsisten terhadap sistem desain.",
  },
  {
    title: "Kode Terstruktur",
    desc: "Arsitektur modular yang mudah dipelihara, diskalakan, dan diaudit oleh tim mana pun.",
  },
  {
    title: "Integritas & Akuntabilitas",
    desc: "Bertanggung jawab penuh atas setiap solusi teknis dari perencanaan hingga produksi.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-2xl"
        >
          <span className="eyebrow-label">Tentang Saya</span>
          <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
            Fokus pada detail, dibangun untuk skala
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-xs"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 shadow-[0_0_20px_rgba(0,229,255,0.15)]">
              <Image
                src="/images/profile-photo.png"
                alt="Moh. Alfan Syaifullah"
                fill
                sizes="320px"
                className="object-cover"
              />
            </div>
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-cyan-glow/10 to-transparent blur-2xl" />
          </motion.div>

          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-base leading-relaxed text-gray-400 sm:text-lg"
            >
              Saya seorang Front-End Developer yang mengutamakan{" "}
              <span className="text-white">pixel-perfect design</span>,{" "}
              <span className="text-white">kode yang terstruktur rapi</span>,
              serta <span className="text-white">integritas dan akuntabilitas</span>{" "}
              dalam setiap proyek. Latar belakang saya mencakup pengembangan
              sistem enterprise skala menengah — mulai dari manajemen
              inventori, administrasi surat, hingga dashboard kesehatan —
              dengan pendekatan problem-solving yang berorientasi pada
              kebutuhan pengguna nyata.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4"
            >
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="glass-card rounded-2xl px-4 py-5 text-center"
                >
                  <div className="font-display text-2xl font-extrabold text-cyan-glow sm:text-3xl">
                    <CountUp value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="mt-1 text-[11px] leading-tight text-gray-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {VALUES.map((value, i) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="glass-card glass-card-hover rounded-2xl p-5"
                >
                  <h3 className="font-display text-sm font-semibold text-white">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-gray-400">
                    {value.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-10"
            >
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
                Teknologi Inti
              </h3>
              <div className="flex flex-wrap gap-3">
                {SKILLS.map((skill, i) => {
                  const Icon = skill.icon;
                  return (
                    <motion.span
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{ duration: 0.4, delay: i * 0.05 }}
                      whileHover={{ y: -3 }}
                      className="glass-card glass-card-hover flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-gray-300"
                    >
                      <Icon className="h-3.5 w-3.5 text-cyan-glow" />
                      {skill.name}
                    </motion.span>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
