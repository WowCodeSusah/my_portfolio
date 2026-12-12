"use client";

import { useState, ViewTransition, type CSSProperties } from "react";
import PulseLink from "@/components/ui/pulse-link";
import { categories, learnMorePath, projectCategories, projectLinks, projects, type Category, type Project } from "@/lib/projects";
import { skillTheme } from "@/lib/skills";
import { useFlip } from "@/lib/use-flip";
import { PANEL_CLASS, panelStyle } from "@/lib/panel";

export type Filter = "All" | Category;

// Cards leave (and arrive) from the left, the top and the right, by column
const EXIT = ["out-left", "out-up", "out-right"];
const ENTER = ["in-l0", "in-u1", "in-r2"];

const ALL = { color: "#ededed", tint: "#0a0a0a", on: "#000000" };
const INK = "#ededed";

export default function ProjectGrid({
  filter,
  onFilterChange,
  highlight,
}: {
  filter: Filter;
  onFilterChange: (f: Filter) => void;
  highlight: string | null;
}) {
  const [open, setOpen] = useState<string | null>(null);

  const used = (Object.keys(categories) as Category[]).filter((c) =>
    projects.some((p) => projectCategories(p).includes(c))
  );
  const filters: Filter[] = ["All", ...used];
  const visible = projects.filter((p) => filter === "All" || projectCategories(p).includes(filter));
  const matches = (p: Project) => !!highlight && p.stack.includes(highlight);
  const anyHit = visible.some(matches);
  // Projects that use the picked skill move to the front
  const ordered = anyHit
    ? [...visible].sort((a, b) => Number(matches(b)) - Number(matches(a)))
    : visible;
  const flip = useFlip(ordered.map((p) => p.slug).join(","));
  const count = (f: Filter) =>
    f === "All" ? projects.length : projects.filter((p) => projectCategories(p).includes(f)).length;

  return (
    <div className={PANEL_CLASS} style={panelStyle(filter)}>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {filters.map((f) => {
          const t = f === "All" ? ALL : categories[f];
          const selected = f === filter;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={selected}
              onClick={() => onFilterChange(f)}
              className="rounded-full border-2 px-4 py-2 text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
              style={{
                backgroundColor: selected ? t.color : "transparent",
                borderColor: t.color,
                color: selected ? t.on : INK,
              }}
            >
              {f} <span className="opacity-70">{count(f)}</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {visible.length} {visible.length === 1 ? "project" : "projects"} shown
      </p>

      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ordered.map((p, idx) => {
          const c = categories[p.category];
          const isOpen = open === p.slug;
          const isHit = matches(p);
          const dim = anyHit && !isHit;
          const links = projectLinks(p);
          const ring = highlight ? skillTheme(highlight).color : c.color;
          return (
            <ViewTransition key={p.slug} exit={EXIT[idx % 3]} enter={ENTER[idx % 3]}>
            <li
              id={`project-${p.slug}`}
              ref={flip(p.slug)}
              className={`glow-card scroll-mt-28 self-start rounded-2xl border border-[var(--line)] bg-black p-6 transition duration-300 motion-reduce:transition-none ${
                dim ? "opacity-40" : "opacity-100"
              }`}
              style={{ "--glow": c.color, boxShadow: isHit
                  ? `0 0 0 2px ${ring}, 0 0 28px ${ring}33`
                  : "0 0 0 0 transparent, 0 0 0 0 transparent" } as CSSProperties}
            >
              {p.image && (
                <div className="-mx-6 -mt-6 mb-5 overflow-hidden rounded-t-[calc(1rem-1px)] border-b border-[var(--line)] bg-[#0a0a0a]">
                  {/* A plain img so animated GIFs keep playing */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.image}
                    alt={`${p.title} preview`}
                    loading="lazy"
                    decoding="async"
                    className="aspect-video w-full object-cover"
                  />
                </div>
              )}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium">
                {projectCategories(p).map((name) => (
                  <span key={name} className="flex items-center gap-2">
                    <span
                      aria-hidden
                      className="size-2.5 rounded-full"
                      style={{ backgroundColor: categories[name].color }}
                    />
                    {name}
                  </span>
                ))}
              </div>
              {learnMorePath(p) ? (
                // Same name as the heading on the case study page, so the title glides between them
                <ViewTransition name={`project-title-${p.slug}`}>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight">{p.title}</h3>
                </ViewTransition>
              ) : (
                <h3 className="mt-3 text-2xl font-semibold tracking-tight">{p.title}</h3>
              )}
              <p className="mt-2 text-[var(--muted)]">{p.pitch}</p>

              <ul className="mt-4 flex flex-wrap gap-2">
                {p.stack.map((s) => {
                  const t = skillTheme(s);
                  return (
                    <li
                      key={s}
                      className="rounded-full px-3 py-1 text-sm font-medium"
                      style={{
                        backgroundColor: s === highlight ? t.color : t.tint,
                        color: s === highlight ? t.on : t.color,
                      }}
                    >
                      {s}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${p.slug}-details`}
                onClick={() => setOpen(isOpen ? null : p.slug)}
                className="text-sm font-semibold underline decoration-2 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                style={{ textDecorationColor: c.color }}
              >
                {isOpen ? "Hide details" : "Show details"}
              </button>
              {learnMorePath(p) && (
                <PulseLink
                  href={learnMorePath(p)!}
                  className="text-sm font-semibold underline decoration-2 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  style={{ textDecorationColor: c.color }}
                >
                  Learn more &rarr;
                </PulseLink>
              )}
              </div>

              <div
                id={`${p.slug}-details`}
                inert={!isOpen}
                className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="pt-4 text-[var(--muted)]">{p.details}</p>
                  {links.length > 0 && (
                    <div className="flex gap-4 pt-3">
                      {links.map((l) => (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-semibold underline decoration-2 underline-offset-4"
                          style={{ textDecorationColor: c.color }}
                        >
                          {l.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </li>
            </ViewTransition>
          );
        })}
      </ul>
    </div>
  );
}
