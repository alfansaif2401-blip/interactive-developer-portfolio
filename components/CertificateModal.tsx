"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShieldCheck, ExternalLink } from "lucide-react";
import { Certificate } from "@/types";

interface CertificateModalProps {
  certificate: Certificate | null;
  onClose: () => void;
}

export default function CertificateModal({
  certificate,
  onClose,
}: CertificateModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (certificate) {
      document.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="absolute inset-0 bg-base-950/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl bg-base-900/95"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup jendela sertifikat"
              className="absolute right-4 top-4 z-20 rounded-full border border-white/10 bg-base-950/60 p-2 text-gray-300 backdrop-blur-md transition-colors hover:border-cyan-glow/30 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {certificate.image && (
              <div className="relative aspect-[3/2] w-full bg-base-950">
                <Image
                  src={certificate.image}
                  alt={`Gambar sertifikat ${certificate.title}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 640px"
                  className="object-contain"
                />
              </div>
            )}

            <div className="p-7">
              <div className="flex items-center gap-2 text-cyan-glow">
                <ShieldCheck className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                  {certificate.issuer}
                </span>
              </div>
              <h3
                id="certificate-modal-title"
                className="mt-3 font-display text-xl font-bold text-white"
              >
                {certificate.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-400">
                {certificate.description}
              </p>
              {certificate.credentialId && (
                <p className="mt-3 text-xs text-gray-500">
                  ID Kredensial:{" "}
                  <span className="text-gray-300">
                    {certificate.credentialId}
                  </span>
                </p>
              )}

              {certificate.verifyUrl && (
                <a
                  href={certificate.verifyUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-cyan-glow px-6 py-3 text-sm font-semibold text-base-950 transition-all duration-300 hover:shadow-glow-cyan"
                >
                  <ExternalLink className="h-4 w-4" />
                  Verifikasi Kredensial
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
