"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import { Project } from "@/types";

function ProjectCard({
  project,
  index,
  highlighted,
}: {
  project: Project;
  index: number;
  highlighted: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 200,
    damping: 20,
  });
  const glareX = useTransform(mouseX, [-0.5, 0.5], ["10%", "90%"]);
  const glareY = useTransform(mouseY, [-0.5, 0.5], ["10%", "90%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.article
      id={project.id}
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      animate={
        highlighted
          ? {
              boxShadow: [
                "0 0 0px rgba(0,229,255,0)",
                "0 0 45px rgba(0,229,255,0.35)",
                "0 0 0px rgba(0,229,255,0)",
              ],
            }
          : {}
      }
      transition={
        highlighted
          ? { duration: 1.6, times: [0, 0.5, 1], ease: "easeInOut" }
          : { duration: 0.7, delay: (index % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }
      }
      className={`glass-card group relative flex scroll-mt-28 flex-col overflow-hidden rounded-3xl ${
        index === 0 ? "md:col-span-2" : ""
      } ${highlighted ? "border-cyan-glow/40" : ""}`}
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden">
        <Image
          src={project.image}
          alt={`Mockup proyek ${project.title}`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-base-950/90 via-base-950/10 to-transparent" />
        <motion.div
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle at ${glareX} ${glareY}, rgba(0,229,255,0.18), transparent 55%)`,
          }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
      </div>

      <div className="flex flex-1 flex-col p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-xl font-bold text-white">
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-cyan-glow/80">
              {project.subtitle}
            </p>
          </div>
          <ArrowUpRight className="h-5 w-5 shrink-0 text-gray-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-glow" />
        </div>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-gray-400">
          <p>
            <span className="font-semibold text-gray-300">Tantangan:</span>{" "}
            {project.challenge}
          </p>
          <p>
            <span className="font-semibold text-gray-300">Solusi:</span>{" "}
            {project.solution}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-gray-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-3 pt-2">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-full bg-cyan-glow px-5 py-2.5 text-xs font-semibold text-base-950 transition-all duration-300 hover:shadow-glow-cyan"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Live Preview
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-xs font-semibold text-gray-300 transition-all duration-300 hover:border-cyan-glow/30 hover:text-white"
          >
            <Github className="h-3.5 w-3.5" />
            GitHub
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  useEffect(() => {
    const onHighlight = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      setHighlightedId(id);
      const timeout = setTimeout(() => setHighlightedId(null), 1700);
      return () => clearTimeout(timeout);
    };
    window.addEventListener("highlight-project", onHighlight);
    return () => window.removeEventListener("highlight-project", onHighlight);
  }, []);

  return (
    <section id="projects" className="relative py-28">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-2xl"
        >
          <span className="eyebrow-label">Studi Kasus</span>
          <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
            Enterprise Projects Showcase
          </h2>
          <p className="mt-4 text-base leading-relaxed text-gray-400">
            Solusi digital yang dirancang untuk menyelesaikan tantangan
            operasional nyata, dari logistik hingga layanan kesehatan.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              highlighted={highlightedId === project.id}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
