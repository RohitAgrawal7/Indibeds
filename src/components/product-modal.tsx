"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ProductPicker } from "@/components/product-picker";
import { IconClose } from "@/components/icons";
import { useStore } from "@/components/store";
import { modalRise, scrimFade } from "@/lib/motion";
import type { Product } from "@/lib/types";

export function ProductModal() {
  const { productId, setProductId } = useStore();
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [product, setProduct] = useState<Product | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!productId) {
      setProduct(null);
      return;
    }
    let alive = true;
    fetch(`/api/products/${encodeURIComponent(productId)}`, { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((payload: { product?: Product } | null) => {
        if (alive) setProduct(payload?.product ?? null);
      })
      .catch(() => {
        if (alive) setProduct(null);
      });
    return () => {
      alive = false;
    };
  }, [productId]);

  useEffect(() => {
    if (!product) return;
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setProductId(null);
      if (event.key !== "Tab" || !panelRef.current) return;
      const nodes = [
        ...panelRef.current.querySelectorAll<HTMLElement>("button, a, input, select, textarea"),
      ].filter((node) => !node.hasAttribute("disabled"));
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      previous?.focus?.();
    };
  }, [product, setProductId]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="scrim"
          variants={reduce ? undefined : scrimFade}
          initial="hidden"
          animate="show"
          exit="exit"
          onMouseDown={() => setProductId(null)}
        >
          <motion.div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-title"
            ref={panelRef}
            variants={reduce ? undefined : modalRise}
            initial="hidden"
            animate="show"
            exit="exit"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              ref={closeRef}
              className="icon-btn modal-close"
              type="button"
              aria-label="Close"
              onClick={() => setProductId(null)}
            >
              <IconClose />
            </button>
            <ProductPicker product={product} layout="modal" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
