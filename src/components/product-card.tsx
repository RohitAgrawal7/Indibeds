"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { categoryMeta, fabricMeta, productSizes, sizeMeta, tagTone } from "@/lib/catalog";
import { ClothStudy } from "@/components/cloth";
import { inr, offPercent, wasPrice } from "@/lib/pricing";
import { useStore } from "@/components/store";
import { fadeUp } from "@/lib/motion";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  const { setProductId } = useStore();
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const color = product.colors[index] ?? product.colors[0];
  const sizes = productSizes(product);
  const basis = sizes.includes("single") ? "Single size" : sizeMeta[sizes[0]].label;
  const was = wasPrice(product.price);
  const off = offPercent(product.price);
  const category = categoryMeta[product.category];

  return (
    <motion.article
      className="card group"
      variants={reduce ? undefined : fadeUp}
      whileHover={reduce ? undefined : { y: -4 }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
    >
      <button
        type="button"
        className="card-media"
        onClick={() => setProductId(product.id)}
      >
        <ClothStudy color={color.hex} pattern={color.pattern} />
        {product.tag && (
          <span className="tag" data-tone={tagTone(product.tag)}>
            {product.tag}
          </span>
        )}
        <span className="sr-only">Quick view {product.name}</span>
      </button>
      <div className="card-body">
        <p className="card-cat">
          {fabricMeta[product.fabric].label} · {category.label}
        </p>
        <h3>
          <Link href={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <p className="price">
          <strong>{inr(product.price)}</strong>
          <s className="was">{inr(was)}</s>
          <em className="off">{off}% OFF</em>
        </p>
        <div className="dot-row" role="group" aria-label={`Colours for ${product.name}`}>
          {product.colors.map((swatch, swatchIndex) => (
            <button
              key={swatch.id}
              type="button"
              className="dot"
              style={{ background: swatch.hex }}
              aria-label={swatch.name}
              aria-pressed={swatchIndex === index}
              onClick={() => setIndex(swatchIndex)}
            />
          ))}
        </div>
        <p className="from m-0">
          From {basis.toLowerCase()} · {color.name}
        </p>
        <button
          type="button"
          className="btn btn-solid card-atc"
          onClick={() => setProductId(product.id)}
        >
          Add to cart
        </button>
      </div>
    </motion.article>
  );
}
