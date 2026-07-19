"use client";

import { useState } from "react";

/**
 * Returns `full` on the very first load of a session (so hero content times
 * itself with the preloader curtain reveal), and `0` on any subsequent
 * render within the same session (so content isn't delayed behind a
 * preloader that no longer shows). Resolved synchronously via lazy state
 * init so the very first client render already has the right value.
 */
export function useIntroDelay(full: number) {
  const [delay] = useState(() => {
    if (typeof window === "undefined") return full;
    return sessionStorage.getItem("intro-seen") ? 0 : full;
  });
  return delay;
}
