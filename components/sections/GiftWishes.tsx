"use client";

import { useEffect, useRef, useState } from "react";
import { gifts, isFilled } from "@/content/gifts";
import { DiamondDivider } from "@/components/ui/Ornaments";
import { Reveal } from "@/components/ui/Reveal";

const DEV = process.env.NODE_ENV !== "production";

/** Copies text, with a fallback for browsers/contexts without the async Clipboard API. */
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }
}

function Todo({ children }: { children: string }) {
  return (
    <span className="rounded-sm border border-dashed border-terracotta/60 px-1.5 py-0.5 font-label text-label-sm text-terracotta">
      TODO {children}
    </span>
  );
}

/** Small, secondary block that sits directly under "The Day". Not a full section. */
export function GiftWishes() {
  const { wishList, mpesa } = gifts;
  const showList = isFilled(wishList.url) || DEV;
  const showMpesa = (isFilled(mpesa.number) && isFilled(mpesa.name)) || DEV;

  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onCopy = async () => {
    // Copy digits only, so it pastes cleanly into the M-Pesa app.
    const ok = await copyText(mpesa.number.replace(/\s+/g, ""));
    if (!ok) return;
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <aside id={gifts.id} aria-labelledby={`${gifts.id}-heading`} className="scroll-mt-8 bg-surface px-gutter-lg pb-section-sm md:pb-section-lg">
      <Reveal className="mx-auto flex max-w-md flex-col items-center gap-5 text-center">
        <DiamondDivider className="w-28 opacity-80" />

        <h2 id={`${gifts.id}-heading`} className="font-display text-headline-md italic font-medium text-on-surface">
          {gifts.heading}
        </h2>
        <p className="font-body text-body-md text-pretty text-on-surface-variant">{gifts.text}</p>

        {showList && (
          <div className="pt-1">
            {isFilled(wishList.url) ? (
              <a
                href={wishList.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-sm border border-primary/35 px-6 py-3 font-label text-label-md uppercase tracking-widest text-primary transition-colors duration-200 ease-out hover:border-primary/60 hover:bg-primary/[0.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
              >
                {wishList.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <Todo>wish list URL</Todo>
            )}
          </div>
        )}

        {showMpesa && (
          <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 pt-1 font-body text-body-sm text-on-surface-variant">
            <span>{mpesa.lead}</span>
            <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
              <span>
                {mpesa.label}:{" "}
                {isFilled(mpesa.number) ? (
                  <span className="font-medium tabular-nums text-on-surface">{mpesa.number}</span>
                ) : (
                  <Todo>number</Todo>
                )}{" "}
                ({isFilled(mpesa.name) ? mpesa.name : <Todo>name</Todo>})
              </span>
              {isFilled(mpesa.number) && (
                <button
                  type="button"
                  onClick={onCopy}
                  aria-label={copied ? "M-Pesa number copied" : `Copy M-Pesa number ${mpesa.number}`}
                  className="inline-flex min-h-8 items-center gap-1 rounded-sm px-1.5 font-label text-label-sm uppercase tracking-widest text-gold-text transition-colors duration-200 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                >
                  {copied ? <CheckIcon /> : <CopyIcon />}
                  <span aria-hidden="true">{copied ? "Copied" : "Copy"}</span>
                </button>
              )}
              {/* Announced to screen readers when the copy succeeds */}
              <span className="sr-only" role="status" aria-live="polite">
                {copied ? "Copied" : ""}
              </span>
            </span>
          </p>
        )}
      </Reveal>
    </aside>
  );
}

function CopyIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="8" y="8" width="12" height="12" rx="2" />
      <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
