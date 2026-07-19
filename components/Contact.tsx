"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";

const SOCIALS = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com/",
    icon: Github,
  },
  {
    label: "Email Kerja",
    href: "mailto:alfan.syaifullah@example.com",
    icon: Mail,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-28">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="glass-card relative overflow-hidden rounded-[2rem] px-8 py-16 text-center sm:px-16"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-cyan-glow/10 blur-[100px]"
          />

          <span className="eyebrow-label justify-center">Mari Berkolaborasi</span>
          <h2 className="mx-auto mt-4 max-w-xl font-display text-3xl font-bold text-white sm:text-4xl">
            Punya proyek yang butuh eksekusi presisi?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base text-gray-400">
            Terbuka untuk diskusi peluang kerja, proyek freelance, maupun
            kolaborasi jangka panjang.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            {SOCIALS.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-6 py-3 text-sm font-semibold text-gray-200 backdrop-blur-md transition-all duration-300 hover:border-cyan-glow/30 hover:text-white hover:shadow-glow-cyan"
                >
                  <Icon className="h-4 w-4 text-cyan-glow" />
                  {social.label}
                  <ArrowUpRight className="h-3.5 w-3.5 text-gray-500 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-glow" />
                </a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
