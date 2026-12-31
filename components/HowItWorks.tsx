"use client";

import { useState } from "react";
import Image from "next/image";
import DownloadButton from "./DownloadButton";

const pieces = [
  { label: "Top", options: [["blackhoodie", "Black hoodie"], ["blackshirt", "Black tee"], ["doomtee", "Graphic tee"]] },
  { label: "Bottom", options: [["bluejeans", "Blue jeans"], ["bluewashjeans", "Washed jeans"], ["blacksweats", "Black sweats"]] },
];

export default function HowItWorks() {
  const [selected, setSelected] = useState([0, 0]);
  return (
    <section id="how-it-works" className="bg-cream">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 py-16 md:py-24 grid md:grid-cols-2 items-center gap-10">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] mb-4">Try the outfit builder</p>
          <h2 className="font-sans font-extrabold text-balance text-4xl lg:text-5xl mb-5">What would you wear?</h2>
          <p className="text-stone max-w-sm leading-relaxed">Pick a top and a pair of bottoms. In Lookbook, you can do this with your own clothes and save the looks you love.</p>
          {pieces.map(({label, options}, row) => (
            <fieldset key={label} className="mt-6">
              <legend className="mb-2 text-sm font-medium">{label}</legend>
              <div className="flex gap-3">
                {options.map(([src, name], i) => (
                  <button key={src} type="button" aria-pressed={selected[row] === i}
                    onClick={() => setSelected(current => current.map((v, j) => row === j ? i : v))}
                    className="bg-warm-white rounded-xl border border-sand/50 aria-pressed:border-ink hover:border-stone p-2">
                    <Image src={`/clothes/${src}.png`} alt={name} width={64} height={64} className="w-14 h-14 object-contain" />
                  </button>
                ))}
              </div>
            </fieldset>
          ))}
        </div>
        <div className="text-center">
          <div className="rounded-3xl bg-warm-white py-7 flex flex-col items-center">
            {pieces.map(({options}, row) => {
              const [src, name] = options[selected[row]];
              return <Image key={src} src={`/clothes/${src}.png`} alt={name} width={240} height={250}
                className={`object-contain ${row ? "h-40 md:h-56" : "h-32 md:h-40"}`} />;
            })}
            <p aria-live="polite" className="text-sm text-stone mt-5">
              {pieces.map(({options}, i) => options[selected[i]][1]).join(" + ")}
            </p>
          </div>
          <DownloadButton className="inline-block mt-6 rounded-full text-sm px-6 py-3">Build with my clothes →</DownloadButton>
        </div>
      </div>
    </section>
  );
}
