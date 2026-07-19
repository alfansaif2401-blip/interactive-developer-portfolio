"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, Download, Github, Linkedin } from "lucide-react";
import ParticleField from "./ParticleField";
import Magnetic from "./Magnetic";
import { useIntroDelay } from "@/lib/useIntroDelay";

const LINE_1 = "Front-End Developer";
const LINE_2 = "& UI/UX Designer";

function splitWords(line: string) {
  return line.split(" ");
}

export default function Hero() {
  const photoRef = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [8, -8]), {
    stiffness: 150,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-8, 8]), {
    stiffness: 150,
    damping: 18,
  });

  const handlePhotoMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = photoRef.current?.getBoundingClientRect();
    if (!rect) return;
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handlePhotoLeave = () => {
    px.set(0);
    py.set(0);
  };

  const handleScrollToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const base = useIntroDelay(1.9);
  const photoBase = useIntroDelay(1.75);
  let charCounter = 0;

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-32 pb-20"
    >
      <ParticleField />

      <div className="section-container relative z-10 grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: base }}
            className="eyebrow-label"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-glow opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-glow" />
            </span>
            Tersedia untuk peluang kolaborasi
          </motion.span>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            <span className="flex flex-wrap gap-x-[0.28em]">
              {splitWords(LINE_1).map((word) => (
                <span key={word} className="flex overflow-hidden pb-1">
                  {word.split("").map((char) => {
                    charCounter += 1;
                    return (
                      <motion.span
                        key={charCounter}
                        initial={{ y: "115%", opacity: 0, rotate: 6 }}
                        animate={{ y: "0%", opacity: 1, rotate: 0 }}
                        transition={{
                          duration: 0.65,
                          delay: base + 0.15 + charCounter * 0.02,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="gradient-heading inline-block"
                      >
                        {char}
                      </motion.span>
                    );
                  })}
                </span>
              ))}
            </span>
            <span className="mt-1 flex flex-wrap gap-x-[0.28em] text-white">
              {splitWords(LINE_2).map((word) => (
                <span key={word} className="flex overflow-hidden pb-1">
                  {word.split("").map((char) => {
                    charCounter += 1;
                    return (
                      <motion.span
                        key={charCounter}
                        initial={{ y: "115%", opacity: 0, rotate: 6 }}
                        animate={{ y: "0%", opacity: 1, rotate: 0 }}
                        transition={{
                          duration: 0.65,
                          delay: base + 0.15 + charCounter * 0.02,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="inline-block"
                      >
                        {char}
                      </motion.span>
                    );
                  })}
                </span>
              ))}
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: base + 0.7 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-gray-400 sm:text-lg"
          >
            Saya membangun platform enterprise yang rapi, terstruktur, dan
            pixel-perfect — dari sistem inventori hingga dashboard kesehatan —
            dengan fondasi kode yang kuat, integritas kerja, dan akuntabilitas
            penuh terhadap setiap solusi yang saya rancang.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: base + 0.85 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic strength={0.4}>
              <a
                href="#projects"
                onClick={handleScrollToProjects}
                className="group inline-flex items-center gap-2 rounded-full bg-cyan-glow px-7 py-3.5 text-sm font-semibold text-base-950 transition-shadow duration-300 hover:shadow-glow-cyan-lg"
              >
                Lihat Proyek
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <Magnetic strength={0.4}>
              <a
                href="/CV_Moh_Alfan_Syaifullah.pdf"
                download
                className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-cyan-glow/30 hover:bg-white/[0.04]"
              >
                <Download className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
                Unduh CV
              </a>
            </Magnetic>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: base + 1.0 }}
            className="mt-12 flex items-center gap-5"
          >
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub"
              className="rounded-full border border-white/10 p-2.5 text-gray-400 transition-colors hover:border-cyan-glow/30 hover:text-cyan-glow"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn"
              className="rounded-full border border-white/10 p-2.5 text-gray-400 transition-colors hover:border-cyan-glow/30 hover:text-cyan-glow"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: photoBase, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm"
          style={{ perspective: 1000 }}
        >
          <div className="absolute inset-0 -z-10 rounded-full bg-cyan-glow/10 blur-3xl" />
          <div
            ref={photoRef}
            onMouseMove={handlePhotoMove}
            onMouseLeave={handlePhotoLeave}
            className="animate-float"
            style={{ transformStyle: "preserve-3d" }}
          >
            <motion.div
              style={{ rotateX, rotateY, transformPerspective: 800 }}
              className="relative mx-auto aspect-square w-full max-w-[360px] overflow-hidden rounded-full border border-white/10 shadow-[0_0_20px_rgba(0,229,255,0.15)]"
            >
              <Image
                src="/images/profile-photo.png"
                alt="Foto formal profil Moh. Alfan Syaifullah"
                fill
                priority
                sizes="(max-width: 768px) 280px, 360px"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/10" />
            </motion.div>
          </div>

          {/* Orbiting ring accents */}
          <motion.div
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute inset-[-18px] rounded-full border border-dashed border-cyan-glow/15"
          />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: photoBase + 0.65 }}
            className="glass-card absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-2xl px-5 py-3"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-glow opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-glow" />
            </span>
            <span className="whitespace-nowrap text-xs font-medium text-gray-300">
              Siap membangun solusi digital Anda
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
