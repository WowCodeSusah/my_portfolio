"use client";

import type { CSSProperties } from "react";

const box = { transformBox: "fill-box", transformOrigin: "center" } as CSSProperties;
const SLOT = 11; // rem between chapter labels
const FADE = [1, 0.5, 0.15]; // opacity of the current chapter, its neighbours, and the ones beyond

/**
 * A road along the bottom of the pinned story, with a truck as the progress bar. The truck, the
 * trail behind it and its wheels follow --sp (0 to 1), which the story writes onto its wrapper
 * as you scroll. Above the road sits the chapter list: the current chapter in the middle, the
 * one before and the one after beside it, and the rest faded out. Labels slide and fade as the
 * scroll moves on, and can be clicked to jump.
 */
export default function TruckProgress({
  stops,
  labels,
  active,
  accent,
  onJump,
}: {
  stops: number[]; // where each chapter starts, 0 to 1
  labels: string[];
  active: number; // index of the current chapter
  accent: string;
  onJump: (index: number) => void;
}) {
  const spin = "rotate(calc(var(--sp) * 5400deg))";
  const wheel = (cx: number) => (
    <g key={cx} style={{ ...box, transform: spin }}>
      <circle cx={cx} cy={45} r={8.5} fill="#111" stroke={accent} strokeWidth={2} />
      <path d={`M${cx - 6} 45h12M${cx} 39v12`} stroke={accent} strokeWidth={1.5} />
    </g>
  );

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-22 h-10">
      <nav aria-label="Story chapters" className="absolute inset-x-0 bottom-[calc(100%+0.25rem)] h-6 overflow-hidden">
        {labels.map((label, i) => {
          const d = Math.abs(i - active);
          const off = Math.max(-3, Math.min(3, i - active));
          return (
            <button
              key={label}
              type="button"
              onClick={() => onJump(i)}
              inert={d > 1}
              aria-current={d === 0 ? "step" : undefined}
              className={`absolute bottom-0 left-1/2 whitespace-nowrap transition duration-500 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                d === 0 ? "text-base font-semibold text-[var(--fg)]" : "text-sm text-[var(--faint)] hover:text-[var(--fg)]"
              }`}
              style={{
                transform: `translateX(calc(-50% + ${off * SLOT}rem))`,
                opacity: FADE[d] ?? 0,
                pointerEvents: d > 1 ? "none" : "auto",
              }}
            >
              {label}
            </button>
          );
        })}
      </nav>

      <div aria-hidden className="absolute inset-0">
        {/* A nudge to scroll that fades as soon as you do */}
        <div
          className="absolute bottom-[calc(100%+0.25rem)] left-0 flex items-center gap-2 text-sm text-[var(--faint)]"
          style={{ opacity: "max(0, calc(1 - var(--sp) * 40))" }}
        >
          <span>Scroll</span>
          <svg viewBox="0 0 16 16" className="size-4 motion-safe:animate-bounce" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3.5 6 8 10.5 12.5 6" />
          </svg>
        </div>
        <div className="absolute inset-x-0 bottom-[3px] h-0.5 rounded bg-[var(--line)]" />
        <div
          className="absolute bottom-[3px] left-0 h-0.5 w-full origin-left rounded"
          style={{ backgroundColor: accent, transform: "scaleX(var(--sp))" }}
        />
        {stops.map((s, i) => (
          <span
            key={i}
            className="absolute bottom-0 size-2 -translate-x-1/2 rounded-full transition-colors duration-300"
            style={{
              left: `calc(${s} * (100% - 5rem) + 2.5rem)`,
              backgroundColor: i <= active ? accent : "var(--line)",
            }}
          />
        ))}
        <div className="absolute bottom-[3px]" style={{ left: "calc(var(--sp) * (100% - 5rem))" }}>
          <svg viewBox="0 0 120 56" className="w-20">
            <rect x="2" y="6" width="68" height="34" rx="5" fill="#000" stroke={accent} strokeWidth="2" />
            <path d="M72 16h22l13 12v12H72z" fill={accent} />
            <path d="M78 20h13l8 8H78z" fill="#000" />
            {[20, 48, 96].map(wheel)}
          </svg>
        </div>
      </div>
    </div>
  );
}
