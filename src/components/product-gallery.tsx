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

  const imageSrc = current?.src ?? product.image ?? "/collections/bedsheets.jpg";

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
    </div>
  );

  return (
    <div className={cn("pdp-gallery", layout === "page" && "pdp-gallery--page")}>
      <div className="pdp__visual">
        {stage}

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

      {slides.length > 1 ? (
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
