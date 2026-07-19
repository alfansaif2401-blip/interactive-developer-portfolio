"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutGrid, X, ArrowRight } from "lucide-react";
import { PROJECTS } from "@/lib/data";

export default function ProjectSidebar() {
  const [open, setOpen] = useState(false);

  const goToProject = (id: string) => {
    setOpen(false);
    window.setTimeout(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
        window.dispatchEvent(
          new CustomEvent("highlight-project", { detail: id })
        );
      }
    }, 250);
  };

  return (
    <>
      {/* Docked tab */}
      <motion.button
        type="button"
        onClick={() => setOpen(true)}
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: open ? 0 : 1, x: open ? 30 : 0 }}
        whileHover={{ x: -4 }}
        transition={{ duration: 0.4 }}
        className="glass-card fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 rounded-l-2xl border-r-0 px-3 py-5 text-cyan-glow shadow-glow-cyan sm:flex"
        aria-label="Buka daftar proyek"
      >
        <LayoutGrid className="h-4 w-4" />
        <span
          className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gray-300"
          style={{ writingMode: "vertical-rl" }}
        >
          Proyek Saya
        </span>
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-glow shadow-glow-cyan" />
      </motion.button>

      {/* Mobile floating tab */}
      <motion.button
        type="button"
        onClick={() => setOpen(true)}
        animate={{ opacity: open ? 0 : 1 }}
        className="glass-card fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full text-cyan-glow shadow-glow-cyan sm:hidden"
        aria-label="Buka daftar proyek"
      >
        <LayoutGrid className="h-5 w-5" />
      </motion.button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[90] bg-base-950/70 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 z-[95] flex w-full max-w-sm flex-col border-l border-white/10 bg-base-900/95 backdrop-blur-xl"
              role="dialog"
              aria-label="Daftar proyek"
            >
              <div className="flex items-center justify-between border-b border-white/5 px-6 py-6">
                <div>
                  <span className="eyebrow-label">Jelajahi</span>
                  <h3 className="mt-1 font-display text-lg font-bold text-white">
                    Semua Proyek
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Tutup daftar proyek"
                  className="rounded-full border border-white/10 p-2 text-gray-300 transition-colors hover:border-cyan-glow/30 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto px-6 py-6">
                {PROJECTS.map((project, i) => (
                  <motion.button
                    key={project.id}
                    type="button"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                    onClick={() => goToProject(project.id)}
                    className="glass-card glass-card-hover group flex w-full items-center gap-4 rounded-2xl p-3 text-left"
                  >
                    <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl border border-white/10">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="80px"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="truncate font-display text-sm font-semibold text-white">
                        {project.title}
                      </h4>
                      <p className="truncate text-xs text-gray-400">
                        {project.subtitle}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-gray-500 transition-all duration-300 group-hover:translate-x-1 group-hover:text-cyan-glow" />
                  </motion.button>
                ))}
              </div>

              <div className="border-t border-white/5 px-6 py-5">
                <p className="text-center text-xs text-gray-500">
                  {PROJECTS.length} proyek enterprise &middot; Klik untuk melompat langsung
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
