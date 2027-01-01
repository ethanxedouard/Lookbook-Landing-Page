"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import DownloadButton from "./DownloadButton";

const slides = [
  ["item-upload", "Photograph a piece", "A white T-shirt in the Lookbook camera"],
  ["closet-mockup", "Browse your closet", "Clothes organized in the closet grid"],
  ["outfit", "Save your outfit", "A saved look with a white tee, jeans and sneakers"],
];

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeMotion(onChange: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function Preview() {
  const [index, setIndex] = useState(0);
  const reduced = useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(motionQuery).matches,
    () => true
  );
  const [playing, setPlaying] = useState<boolean | null>(null);
  const autoplay = playing ?? !reduced;

  useEffect(() => {
    if (!autoplay) return;
    const timer = setInterval(() => setIndex(i => (i + 1) % slides.length), 3500);
    return () => clearInterval(timer);
  }, [autoplay]);

  return (
    <div className="flex flex-col items-center" role="group" aria-label="Lookbook app preview">
      <div className="relative w-full flex justify-center items-center">
        <div className="relative w-[min(60%,245px)] aspect-[656/1350] rounded-[18%/9%] shadow-2xl shadow-ink/20">
          {slides.map(([src, , alt], i) => (
            <Image key={src} src={`/screens/${src}.png`} alt={alt} fill
              sizes="245px" priority={i === 0} aria-hidden={i !== index}
              className={`rounded-[18%/9%] motion-safe:transition-opacity duration-500 ${index === i ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </div>
      </div>
      <div className="flex items-center mt-5 gap-1 text-sm">
        {slides.map(([src, label], i) => (
          <button key={src} type="button" aria-label={label} aria-pressed={i === index}
            onClick={() => { setIndex(i); setPlaying(false); }}
            className="grid place-items-center w-7 h-10">
            <span className={`rounded-full h-1.5 ${index === i ? "w-6 bg-ink" : "w-1.5 bg-stone/50"}`} />
          </button>
        ))}
        <span className="w-36 text-center">{slides[index][1]}</span>
        <button type="button" aria-label={autoplay ? "Pause preview" : "Play preview"}
          onClick={() => setPlaying(!autoplay)} className="grid place-items-center w-10 h-10">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
            <path d={autoplay ? "M2 1h3v10H2zM7 1h3v10H7z" : "M2 1v10l9-5z"} />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-warm-white via-cream to-blush/60">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(155,142,196,0.1),transparent_55%)]" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 md:h-64 bg-gradient-to-t from-warm-white to-transparent" />
      <div className="relative max-w-7xl mx-auto grid md:grid-cols-[1.2fr_1fr] gap-10 items-center px-6 sm:px-10 lg:px-16 pt-32 lg:pt-36 pb-10">
        <div className="text-center md:text-left">
          <p className="flex items-center justify-center md:justify-start flex-wrap gap-x-3 text-xs sm:text-sm mb-6">
            <span><span aria-hidden="true" className="tracking-wider">★★★★★</span> 5.0 on the App Store</span>
            <span className="border-l border-sand pl-3">1,000+ downloads</span>
          </p>
          <h1 className="font-sans font-extrabold tracking-tight text-[clamp(1.875rem,9.4vw,3.5rem)] md:text-[5vw] xl:text-[4rem] leading-[1.08] mb-6">
            Build outfits from{" "}
            <span className="block text-balance">clothes you already own.</span>
          </h1>
          <p className="text-base sm:text-lg text-stone leading-relaxed max-w-md mx-auto md:mx-0 mb-8">
            Photograph your clothes, try new combinations, and save tomorrow’s outfit before you go to bed.
          </p>
          <DownloadButton className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-semibold rounded-full hover:bg-charcoal hover:shadow-lg">
            <Image src="/apple-logo.svg" width={18} height={18} alt="" className="invert" />
            Download on the App Store
          </DownloadButton>
          <p className="text-sm mt-4 text-stone">Free to use · No subscription · Unlimited items</p>
        </div>
        <Preview />
      </div>
    </section>
  );
}
