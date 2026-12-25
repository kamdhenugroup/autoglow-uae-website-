"use client";

import { useEffect } from "react";

/** Button sounds. Browsers only allow sound after the first touch or key, so that is when they load. */
export function SoundEffects() {
  useEffect(() => {
    const start = () =>
      import("cuelume")
        .then((m) => m.bind())
        .catch(() => {});
    addEventListener("pointerover", start, { once: true, passive: true });
    return () => removeEventListener("pointerover", start);
  }, []);

  return null;
}
