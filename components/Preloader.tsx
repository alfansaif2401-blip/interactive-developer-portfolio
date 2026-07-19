"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAME = "ALFAN SYAIFULLAH";

export default function Preloader() {
  const [show, setShow] = useState(true);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const alreadySeen = sessionStorage.getItem("intro-seen");
    if (alreadySeen) {
      setShow(false);
      return;
    }

    let raf: number;
    const start = performance.now();
    const duration = 1900;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        raf = requestAnimationFrame(tick);
      } else {
        setDone(true);
        sessionStorage.setItem("intro-seen", "1");
        setTimeout(() => setShow(false), 950);
      }
    };
    raf = requestAnimationFrame(tick);

    document.body.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (!show) {
      document.body.style.overflow = "";
    }
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, delay: 0.55 } }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-base-950"
        >
          {/* Curtain panels that split apart */}
          <motion.div
            initial={{ scaleY: 1 }}
            animate={done ? { scaleY: 0 } : { scaleY: 1 }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            style={{ transformOrigin: "top" }}
            className="absolute inset-x-0 top-0 h-1/2 bg-base-950"
          />
          <motion.div
            initial={{ scaleY: 1 }}
            animate={done ? { scaleY: 0 } : { scaleY: 1 }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            style={{ transformOrigin: "bottom" }}
            className="absolute inset-x-0 bottom-0 h-1/2 bg-base-950"
          />

          {/* Ambient glow */}
          <motion.div
            animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.15, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-cyan-glow/10 blur-[110px]"
          />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: done ? 0 : 1 }}
            transition={{ duration: 0.4 }}
            className="relative z-10 flex flex-col items-center px-6"
          >
            <div className="flex flex-wrap justify-center gap-x-3 gap-y-1">
              {NAME.split(" ").map((word, wi) => (
                <span key={wi} className="flex overflow-hidden">
                  {word.split("").map((char, ci) => (
                    <motion.span
                      key={ci}
                      initial={{ y: "110%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.7,
                        delay: 0.15 + (wi * word.length + ci) * 0.045,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="font-display text-2xl font-extrabold tracking-[0.15em] text-white sm:text-4xl"
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="mt-8 flex w-56 items-center gap-3 sm:w-72"
            >
              <div className="h-px flex-1 overflow-hidden bg-white/10">
                <motion.div
                  className="h-full bg-cyan-glow shadow-glow-cyan"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="w-10 font-display text-xs font-semibold tabular-nums text-cyan-glow">
                {progress}%
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
