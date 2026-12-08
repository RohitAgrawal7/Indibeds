"use client";

/**
 * HeroBanner
 * -----------------------------------------------------------------------------
 * Tall full-bleed carousel: photo first, simple copy — title, one line, one CTA.
 */

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";
import { easeOut } from "@/lib/motion";

export type BannerSlide = {
  id: string;
  title: string;
  line: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  overlay?: string;
};

const DEFAULT_SLIDES: BannerSlide[] = [
  {
    id: "festive",
    title: "The Festive Edit",
    line: "Season beds, clear sizes, cloth you can see.",
    ctaLabel: "Shop solids",
    ctaHref: "/solid-bedsheets",
    image: "/banners/festive-v2.jpg",
    imageAlt: "Festive bedroom with layered bedding",
    overlay:
      "linear-gradient(180deg, rgba(31,28,26,0.2) 0%, rgba(31,28,26,0.35) 45%, rgba(31,28,26,0.72) 100%)",
  },
  {
    id: "1500",
    title: "The 1500 Store",
    line: "Honest starting numbers for everyday beds.",
    ctaLabel: "Enter the store",
    ctaHref: "/the-1500-store",
    image: "/banners/store-v2.jpg",
    imageAlt: "Clean everyday bed styling",
    overlay:
      "linear-gradient(180deg, rgba(31,28,26,0.18) 0%, rgba(31,28,26,0.32) 48%, rgba(31,28,26,0.7) 100%)",
  },
  {
    id: "wedding",
    title: "Wedding Special",
    line: "Ceremony sets with every piece listed.",
    ctaLabel: "Shop ethnic",
    ctaHref: "/ethnic-bedsheets",
    image: "/banners/wedding-v2.jpg",
    imageAlt: "Soft wedding bed styling",
    overlay:
      "linear-gradient(180deg, rgba(31,28,26,0.22) 0%, rgba(31,28,26,0.4) 50%, rgba(31,28,26,0.74) 100%)",
  },
];

const AUTO_MS = 6500;

export default function HeroBanner({
  slides = DEFAULT_SLIDES,
  className = "",
}: {
  slides?: BannerSlide[];
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const reduce = useReducedMotion();
  const count = slides.length;
  const slide = slides[index] ?? slides[0];

  const go = useCallback(
    (next: number) => {
      if (count === 0) return;
      setIndex(((next % count) + count) % count);
      setProgressKey((key) => key + 1);
    },
    [count],
  );

  useEffect(() => {
    if (paused || reduce || count < 2) return;
    const timer = window.setInterval(() => go(index + 1), AUTO_MS);
    return () => window.clearInterval(timer);
  }, [count, go, index, paused, reduce]);

  if (!slide) return null;

  return (
    <section
      className={cn("hero-banner", className)}
      aria-roledescription="carousel"
      aria-label="Promotions"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <div className="hero-banner__frame">
        <AnimatePresence mode="wait" initial={false}>
          <motion.article
            key={slide.id}
            className="hero-banner__slide"
            initial={reduce ? false : { opacity: 0.25 }}
            animate={{ opacity: 1, transition: easeOut }}
            exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.28 } }}
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${count}: ${slide.title}`}
          >
            <motion.div
              className="hero-banner__media"
              initial={reduce ? false : { scale: 1.05 }}
              animate={{ scale: 1, transition: { duration: reduce ? 0 : 6.5, ease: "linear" } }}
            >
              <Image
                src={slide.image}
                alt={slide.imageAlt}
                fill
                priority={index === 0}
                sizes="100vw"
                className="hero-banner__image"
              />
            </motion.div>
            <div
              className="hero-banner__wash"
              style={{ background: slide.overlay }}
              aria-hidden
            />

            <div className="hero-banner__content">
              <h1 className="hero-banner__title">{slide.title}</h1>
              <p className="hero-banner__line">{slide.line}</p>
              <Link href={slide.ctaHref} className="hero-banner__cta">
                {slide.ctaLabel}
              </Link>
            </div>
          </motion.article>
        </AnimatePresence>

        {count > 1 && (
          <>
            <button
              type="button"
              className="hero-banner__arrow hero-banner__arrow--prev"
              aria-label="Previous slide"
              onClick={() => go(index - 1)}
            >
              ‹
            </button>
            <button
              type="button"
              className="hero-banner__arrow hero-banner__arrow--next"
              aria-label="Next slide"
              onClick={() => go(index + 1)}
            >
              ›
            </button>

            <div className="hero-banner__dots" role="tablist" aria-label="Slides">
              {slides.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Go to slide ${i + 1}: ${item.title}`}
                  className={cn("hero-banner__dot", i === index && "is-active")}
                  onClick={() => go(i)}
                />
              ))}
            </div>

            {!reduce && (
              <div className="hero-banner__progress" aria-hidden>
                <span
                  key={progressKey}
                  className={cn("hero-banner__progress-bar", paused && "is-paused")}
                  style={{ animationDuration: `${AUTO_MS}ms` }}
                />
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
