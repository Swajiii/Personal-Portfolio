"use client";

import { useState, type KeyboardEvent } from "react";
import GallerySlide, { type Photo } from "./GallerySlide";

const buttonClass =
  "cursor-pointer border-2 border-cyan bg-cyan px-5 py-3 font-mono text-sm font-semibold text-bg hover:border-cyan-soft hover:bg-cyan-soft disabled:cursor-default disabled:opacity-40";

export default function GalleryViewer({ photos }: { photos: Photo[] }) {
  const [index, setIndex] = useState(0);
  const total = photos.length;
  const current = Math.min(index, total - 1);
  const single = total < 2;

  const move = (step: number) => setIndex((current + step + total) % total);

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  };

  return (
    <div className="mx-auto max-w-[800px]" onKeyDown={handleKeyDown}>
      <GallerySlide {...photos[current]} />
      <div className="mt-5 flex items-center justify-between gap-4">
        <button type="button" onClick={() => move(-1)} disabled={single} className={buttonClass}>
          ← Previous
        </button>
        <p aria-live="polite" className="font-mono text-sm text-muted">
          {current + 1} / {total}
        </p>
        <button type="button" onClick={() => move(1)} disabled={single} className={buttonClass}>
          Next →
        </button>
      </div>
    </div>
  );
}
