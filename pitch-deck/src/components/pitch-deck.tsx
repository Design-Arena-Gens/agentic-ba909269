"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { PitchSlide } from "@/data/slides";
import { cn } from "@/lib/utils";

type PitchDeckProps = {
  slides: PitchSlide[];
};

const backgroundMap: Record<
  NonNullable<PitchSlide["background"]>,
  string
> = {
  default: "from-slate-950 via-slate-900 to-slate-950",
  accent: "from-sky-600 via-blue-800 to-slate-950",
  dark: "from-black via-slate-950 to-zinc-900",
};

const ringMap: Record<NonNullable<PitchSlide["background"]>, string> = {
  default: "ring-white/15",
  accent: "ring-sky-200/60",
  dark: "ring-cyan-400/40",
};

export function PitchDeck({ slides }: PitchDeckProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const clampedIndex = useCallback(
    (index: number) => {
      if (index < 0) return slides.length - 1;
      if (index >= slides.length) return 0;
      return index;
    },
    [slides.length],
  );

  const goTo = useCallback(
    (nextIndex: number) => {
      setActiveIndex(clampedIndex(nextIndex));
    },
    [clampedIndex],
  );

  const goNext = useCallback(() => {
    goTo(activeIndex + 1);
  }, [activeIndex, goTo]);

  const goPrev = useCallback(() => {
    goTo(activeIndex - 1);
  }, [activeIndex, goTo]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === "PageDown") {
        event.preventDefault();
        goNext();
      }
      if (event.key === "ArrowLeft" || event.key === "PageUp") {
        event.preventDefault();
        goPrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrev]);

  const activeSlide = slides[activeIndex];

  const progress = useMemo(() => {
    if (slides.length <= 1) return 0;
    return Math.round(((activeIndex + 1) / slides.length) * 100);
  }, [activeIndex, slides.length]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-white">
      <header className="flex items-center justify-between border-b border-white/5 px-8 py-6">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sky-500/90 text-lg font-semibold shadow-lg shadow-sky-500/30">
            A
          </span>
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-200/80">
              Aurora Labs
            </p>
            <p className="text-sm text-white/70">
              Investor Presentation — {slides.length} slides
            </p>
          </div>
        </div>

        <div className="hidden items-center gap-6 md:flex">
          <div className="relative h-2 w-40 overflow-hidden rounded-full bg-white/10">
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-sky-400 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-sm text-white/70">
            Slide {activeIndex + 1}/{slides.length}
          </span>
        </div>
      </header>

      <main className="flex flex-1 flex-col gap-8 px-4 py-10 md:px-10 lg:flex-row">
        <aside className="order-2 flex max-h-[calc(100vh-12rem)] flex-row gap-4 overflow-x-auto pb-4 pl-2 pr-4 lg:order-1 lg:w-60 lg:flex-col lg:overflow-y-auto lg:pb-0 lg:pl-0">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              onClick={() => goTo(index)}
              className={cn(
                "group relative flex min-w-[220px] flex-1 items-start gap-3 rounded-xl border border-white/5 bg-white/5 px-4 py-3 text-left transition-all duration-200 hover:border-sky-400/80 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 lg:min-w-0",
                index === activeIndex && "border-sky-400/60 bg-sky-500/15",
              )}
            >
              <span className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-sky-200/70">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="flex flex-col">
                {slide.eyebrow && (
                  <p className="text-[11px] uppercase tracking-[0.4em] text-white/40">
                    {slide.eyebrow}
                  </p>
                )}
                <p className="line-clamp-2 text-sm font-semibold text-white/90">
                  {slide.title}
                </p>
              </div>
              <span
                className={cn(
                  "absolute inset-y-3 right-3 w-1 rounded-full bg-sky-400/30 opacity-0 transition-opacity group-hover:opacity-100",
                  index === activeIndex && "opacity-100",
                )}
              />
            </button>
          ))}
        </aside>

        <section className="order-1 flex flex-1 items-center justify-center lg:order-2">
          <article
            className={cn(
              "relative w-full max-w-3xl overflow-hidden rounded-[36px] border border-white/10 bg-gradient-to-br p-[1px] transition duration-300",
              ringMap[activeSlide.background ?? "default"],
            )}
          >
            <div
              className={cn(
                "relative flex h-full w-full flex-col gap-10 rounded-[34px] bg-gradient-to-br px-10 py-12 shadow-2xl shadow-black/40 transition-all duration-300",
                backgroundMap[activeSlide.background ?? "default"],
              )}
            >
              <div className="pointer-events-none absolute inset-0 before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.25),transparent_55%)] before:mix-blend-screen" />

              <div className="relative flex flex-col gap-4">
                {activeSlide.eyebrow && (
                  <span className="text-xs font-semibold uppercase tracking-[0.4em] text-sky-200/80">
                    {activeSlide.eyebrow}
                  </span>
                )}
                <h1 className="text-3xl font-semibold leading-tight text-white sm:text-4xl">
                  {activeSlide.title}
                </h1>
                {activeSlide.subtitle && (
                  <p className="text-lg text-slate-100/85 sm:text-xl">
                    {activeSlide.subtitle}
                  </p>
                )}
                {activeSlide.description && (
                  <p className="max-w-2xl text-base text-white/75 sm:text-lg">
                    {activeSlide.description}
                  </p>
                )}
              </div>

              {activeSlide.bullets && (
                <ul className="relative flex flex-col gap-4 text-base text-white/85 sm:text-lg">
                  {activeSlide.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 rounded-2xl bg-white/5 p-4 leading-relaxed shadow-lg shadow-black/20 backdrop-blur-md transition-all duration-300 hover:bg-white/10"
                    >
                      <span className="mt-1 inline-flex h-2.5 w-2.5 flex-none rounded-full bg-sky-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeSlide.highlight && (
                <div className="relative flex items-center gap-6 rounded-3xl border border-white/10 bg-white/10 px-6 py-5 text-sm uppercase tracking-[0.4em] text-white/70 backdrop-blur-xl">
                  <div className="flex flex-col text-left tracking-[0.15em]">
                    <span className="text-[11px] text-white/60">
                      {activeSlide.highlight.label}
                    </span>
                    <span className="text-2xl font-semibold leading-tight text-white">
                      {activeSlide.highlight.value}
                    </span>
                  </div>
                  <p className="hidden text-[11px] uppercase tracking-[0.4em] text-white/50 sm:block">
                    Verified in pilot initiatives
                  </p>
                </div>
              )}

              {activeSlide.footerNote && (
                <footer className="relative mt-auto flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/40">
                  <span>{activeSlide.footerNote}</span>
                  <span>{String(activeIndex + 1).padStart(2, "0")}</span>
                </footer>
              )}
            </div>
          </article>
        </section>
      </main>

      <footer className="flex flex-col gap-4 border-t border-white/5 px-6 py-6 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={goPrev}
            className="rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.4em] text-white/70 transition hover:border-sky-400/60 hover:text-white"
          >
            Previous
          </button>
          <button
            onClick={goNext}
            className="rounded-full border border-transparent bg-sky-500/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.4em] text-slate-950 transition hover:bg-sky-400"
          >
            Next
          </button>
        </div>
        <p className="text-xs uppercase tracking-[0.3em] text-white/40">
          Navigate with arrow keys · Export-ready layout
        </p>
      </footer>
    </div>
  );
}
