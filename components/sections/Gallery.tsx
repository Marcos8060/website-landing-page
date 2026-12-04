"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { gallery, galleryIntro } from "@/content/sections";
import { photoMeta } from "@/lib/photos.generated";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const touchX = useRef<number | null>(null);

  const open = (i: number, el: HTMLButtonElement) => {
    opener.current = el;
    setIndex(i);
    dialog.current?.showModal();
  };
  const close = useCallback(() => dialog.current?.close(), []);
  const step = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + gallery.length) % gallery.length)),
    [],
  );

  // Native <dialog> handles Esc + focus trapping; we add arrows, scroll lock and focus return.
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onClose = () => {
      document.documentElement.style.overflow = "";
      setIndex(null);
      opener.current?.focus();
    };
    d.addEventListener("keydown", onKey);
    d.addEventListener("close", onClose);
    return () => {
      d.removeEventListener("keydown", onKey);
      d.removeEventListener("close", onClose);
    };
  }, [step]);

  useEffect(() => {
    if (index !== null) document.documentElement.style.overflow = "hidden";
  }, [index]);

  const current = index === null ? null : gallery[index];

  return (
    <section
      id="gallery"
      className="border-t border-outline-variant/25 bg-surface-container-low/60 px-gutter-lg py-section-sm md:py-section-lg"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading {...galleryIntro} className="mb-14 max-w-xl" />
        </Reveal>

        <ul className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {gallery.map((photo, i) => (
            <li key={photo.name} className="mb-5 break-inside-avoid">
              <Reveal delay={(i % 3) * 0.08}>
                <button
                  type="button"
                  onClick={(e) => open(i, e.currentTarget)}
                  className="group block w-full cursor-zoom-in overflow-hidden rounded-md border border-outline-variant/35 bg-surface p-1.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                  aria-label={`Open photo ${i + 1} of ${gallery.length}: ${photo.alt}`}
                >
                  <span className="relative block overflow-hidden rounded-sm" style={{ aspectRatio: photo.aspect }}>
                    <Photo
                      name={photo.name}
                      alt=""
                      position={photo.position}
                      sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw"
                      className="transition-transform duration-500 ease-editorial group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      {/* Lightbox */}
      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onClick={(e) => e.target === e.currentTarget && close()}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
        className="lightbox m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-on-primary backdrop:bg-charcoal/95"
      >
        {current && index !== null && (
          <div className="flex h-full flex-col" onClick={(e) => e.target === e.currentTarget && close()}>
            <div className="flex items-center justify-between px-gutter-lg pt-5 pb-3">
              <span className="font-label text-label-md uppercase tracking-widest text-on-primary/80 tabular-nums" aria-live="polite">
                {index + 1} / {gallery.length}
              </span>
              <button
                type="button"
                onClick={close}
                autoFocus
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-secondary/60 hover:bg-secondary/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                aria-label="Close photo viewer"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <figure className="relative mx-auto min-h-0 w-full max-w-5xl flex-1 px-gutter-md" onClick={(e) => e.target === e.currentTarget && close()}>
              <div className="relative h-full w-full">
                <Image
                  key={current.name}
                  src={photoMeta[current.name].src}
                  alt={current.alt}
                  fill
                  sizes="100vw"
                  placeholder="blur"
                  blurDataURL={photoMeta[current.name].blurDataURL}
                  className="object-contain"
                />
              </div>
              <figcaption className="sr-only">{current.alt}</figcaption>
            </figure>

            <div className="flex items-center justify-center gap-6 px-gutter-lg pt-3 pb-6">
              <NavButton dir={-1} onClick={() => step(-1)} />
              <NavButton dir={1} onClick={() => step(1)} />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

function NavButton({ dir, onClick }: { dir: 1 | -1; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === 1 ? "Next photo" : "Previous photo"}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-secondary/60 hover:bg-secondary/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
    >
      <svg viewBox="0 0 24 24" className={`h-5 w-5 ${dir === -1 ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M4 12h16M14 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
