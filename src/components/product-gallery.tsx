"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { IconClose, IconHeart } from "@/components/icons";
import { cn } from "@/lib/cn";
import { easeQuick } from "@/lib/motion";
import { productScenes } from "@/lib/product-scenes";
import type { Colorway, Product } from "@/lib/types";

type Slide = { src: string; label: string };

export function ProductGallery({
  product,
  color,
  layout,
  liked,
  onToggleWish,
}: {
  product: Product;
  color: Colorway;
  layout: "modal" | "page";
  liked: boolean;
  onToggleWish: () => void;
}) {
  const reduce = useReducedMotion();
  const scenes = useMemo(() => productScenes(product), [product]);
  const slides = useMemo<Slide[]>(
    () =>
      scenes.map((src, index) => ({
        src,
        label: scenes.length === 1 ? "Product image" : `View ${index + 1}`,
      })),
    [scenes],
  );

  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const [shared, setShared] = useState(false);
  const isPage = layout === "page";

  const safeIndex = Math.min(index, Math.max(0, slides.length - 1));
  const current = slides[safeIndex] ?? slides[0];

  const go = useCallback(
    (delta: number) => {
      if (slides.length < 2) return;
      setIndex((value) => (value + delta + slides.length) % slides.length);
      setZoom(false);
    },
    [slides.length],
  );

  useEffect(() => {
    setIndex(0);
    setZoom(false);
  }, [product.id]);

  useEffect(() => {
    if (!fullscreen) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setFullscreen(false);
      if (event.key === "ArrowLeft") go(-1);
      if (event.key === "ArrowRight") go(1);
    }
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [fullscreen, go]);

  function onMove(event: React.MouseEvent<HTMLDivElement>) {
    if (!zoom) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setOrigin(`${Math.max(0, Math.min(100, x))}% ${Math.max(0, Math.min(100, y))}%`);
  }

  const imageSrc = current?.src ?? product.image ?? "";

  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: product.name, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setShared(true);
      window.setTimeout(() => setShared(false), 1800);
    } catch {
      /* The share sheet was closed. */
    }
  }

  const stage = (
    <div
      className={cn("pdp-gallery__stage", zoom && "is-zoom")}
      onMouseMove={onMove}
      onMouseLeave={() => zoom && setOrigin("50% 50%")}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={`${safeIndex}-${imageSrc}-${color.id}`}
          className="pdp-gallery__frame"
          initial={reduce ? false : { opacity: 0.35 }}
          animate={{ opacity: 1, transition: easeQuick }}
          exit={reduce ? undefined : { opacity: 0.2 }}
        >
          {imageSrc ? (
          <Image
            src={imageSrc}
            alt={`${product.name} — ${current?.label ?? "view"}`}
            fill
            sizes={
              fullscreen
                ? "100vw"
                : layout === "page"
                  ? "(max-width: 719px) 100vw, 46vw"
                  : "(max-width: 719px) 100vw, 480px"
            }
            className="pdp-gallery__photo"
            style={zoom ? { transformOrigin: origin, transform: "scale(1.85)" } : undefined}
            priority={layout === "page" && safeIndex === 0}
          />
          ) : null}
          <span
            className="pdp-gallery__tint"
            style={{
              background: `linear-gradient(165deg, ${color.hex}55, transparent 58%)`,
            }}
            aria-hidden
          />
        </motion.div>
      </AnimatePresence>

      {slides.length > 1 ? (
        <>
          <button
            type="button"
            className="pdp-gallery__arrow pdp-gallery__arrow--prev"
            aria-label="Previous image"
            onClick={() => go(-1)}
          >
            ‹
          </button>
          <button
            type="button"
            className="pdp-gallery__arrow pdp-gallery__arrow--next"
            aria-label="Next image"
            onClick={() => go(1)}
          >
            ›
          </button>
        </>
      ) : null}

      {isPage ? (
        <button
          type="button"
          className={cn("pdp-gallery__zoom", zoom && "is-on")}
          aria-pressed={zoom}
          onClick={() => setZoom((value) => !value)}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
            <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
            <path d="M16 16l4.5 4.5M11 8.5v5M8.5 11h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          {zoom ? "Zoom on" : "Zoom"}
        </button>
      ) : (
        <>
          <div className="pdp-gallery__tools">
            <button
              type="button"
              className={cn("pdp-gallery__tool", zoom && "is-on")}
              aria-pressed={zoom}
              onClick={() => setZoom((value) => !value)}
            >
              Zoom
            </button>
            <button
              type="button"
              className="pdp-gallery__tool"
              onClick={() => {
                setFullscreen(true);
                setZoom(false);
              }}
            >
              Full screen
            </button>
          </div>

          <p className="pdp-gallery__count">
            {slides.length ? `${safeIndex + 1} / ${slides.length}` : "1 / 1"} ·{" "}
            {current?.label ?? "Product image"}
          </p>
        </>
      )}
    </div>
  );

  return (
    <div className={cn("pdp-gallery", layout === "page" && "pdp-gallery--page")}>
      <div className="pdp__visual">
        {stage}

        <div className="pdp-gallery__icons">
          {isPage ? (
            <button
              type="button"
              className="pdp__wish pdp__share"
              aria-label={shared ? "Link copied" : `Share ${product.name}`}
              onClick={share}
            >
              {shared ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <circle cx="6" cy="12" r="2.6" stroke="currentColor" strokeWidth="1.7" />
                  <circle cx="17.5" cy="5.5" r="2.6" stroke="currentColor" strokeWidth="1.7" />
                  <circle cx="17.5" cy="18.5" r="2.6" stroke="currentColor" strokeWidth="1.7" />
                  <path d="M8.3 10.8l6.9-4M8.3 13.2l6.9 4" stroke="currentColor" strokeWidth="1.7" />
                </svg>
              )}
            </button>
          ) : null}
          <button
            type="button"
            className={cn("pdp__wish", liked && "is-liked")}
            aria-label={
              liked ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`
            }
            aria-pressed={liked}
            onClick={onToggleWish}
          >
            <IconHeart filled={liked} />
          </button>
        </div>
      </div>

      {slides.length > 1 ? (
        <div className="pdp-gallery__rail">
          {isPage ? (
            <button
              type="button"
              className="pdp-gallery__rail-arrow"
              aria-label="Previous image"
              onClick={() => go(-1)}
            >
              ‹
            </button>
          ) : null}
          <div className="pdp-gallery__thumbs" role="tablist" aria-label="Product images">
            {slides.map((slide, slideIndex) => {
              const active = slideIndex === safeIndex;
              return (
                <button
                  key={`${slide.src}-${slideIndex}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={cn("pdp-gallery__thumb", active && "is-active")}
                  onClick={() => {
                    setIndex(slideIndex);
                    setZoom(false);
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={slide.src} alt="" />
                  <span className="sr-only">{slide.label}</span>
                </button>
              );
            })}
          </div>
          {isPage ? (
            <button
              type="button"
              className="pdp-gallery__rail-arrow"
              aria-label="Next image"
              onClick={() => go(1)}
            >
              ›
            </button>
          ) : null}
        </div>
      ) : null}

      {fullscreen ? (
        <div className="pdp-lightbox" role="dialog" aria-modal="true" aria-label="Image full screen">
          <button
            type="button"
            className="pdp-lightbox__close"
            aria-label="Close full screen"
            onClick={() => setFullscreen(false)}
          >
            <IconClose />
          </button>
          <div className="pdp-lightbox__inner">
            {slides.length > 1 ? (
              <button
                type="button"
                className="pdp-gallery__arrow pdp-gallery__arrow--prev"
                aria-label="Previous image"
                onClick={() => go(-1)}
              >
                ‹
              </button>
            ) : null}
            <div
              className={cn("pdp-lightbox__stage", zoom && "is-zoom")}
              onMouseMove={onMove}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imageSrc}
                alt={`${product.name} — ${current?.label ?? "view"}`}
                style={zoom ? { transformOrigin: origin, transform: "scale(1.7)" } : undefined}
              />
            </div>
            {slides.length > 1 ? (
              <button
                type="button"
                className="pdp-gallery__arrow pdp-gallery__arrow--next"
                aria-label="Next image"
                onClick={() => go(1)}
              >
                ›
              </button>
            ) : null}
          </div>
          <div className="pdp-lightbox__bar">
            <p>
              {slides.length ? `${safeIndex + 1} / ${slides.length}` : "1 / 1"} ·{" "}
              {current?.label ?? "Product image"}
            </p>
            <button
              type="button"
              className={cn("pdp-gallery__tool", zoom && "is-on")}
              onClick={() => setZoom((value) => !value)}
            >
              {zoom ? "Zoom off" : "Zoom"}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
