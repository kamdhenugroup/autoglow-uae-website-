"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/** The poster shows at once; the video joins after the page has loaded, and not for visitors saving data. */
export function HeroVideo({ src }: { src: string }) {
  const [on, setOn] = useState(false);
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const saving = (navigator as unknown as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!src || saving || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setTimeout>;
    const start = () => (timer = setTimeout(() => setOn(true), 600));
    if (document.readyState === "complete") start();
    else addEventListener("load", start, { once: true });
    return () => {
      removeEventListener("load", start);
      clearTimeout(timer);
    };
  }, [src]);

  return (
    <>
      <Image src="/images/hero-poster.jpg" alt="" fill priority sizes="100vw" quality={60} className="object-cover scale-[1.01]" />
      {on && (
        <video
          ref={ref}
          autoPlay
          loop
          muted
          playsInline
          onPlaying={() => setPlaying(true)}
          className={`absolute top-0 left-0 w-full h-full object-cover scale-[1.01] transition-opacity duration-500 ${playing ? "opacity-100" : "opacity-0"}`}
        >
          <source src={src} type="video/webm" />
        </video>
      )}
    </>
  );
}
