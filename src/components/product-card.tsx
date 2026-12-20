"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { categoryInfo, fabricMeta, productSizes, sizeMeta, tagTone } from "@/lib/catalog";
import { inr, offPercent, wasPrice } from "@/lib/pricing";
import { hoverSceneFor, sceneFor } from "@/lib/product-scenes";
import { useStore } from "@/components/store";
import { IconBag, IconHeart } from "@/components/icons";
import { cn } from "@/lib/cn";
import { fadeUp } from "@/lib/motion";
import { useWishlist } from "@/lib/wishlist";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  const { setProductId } = useStore();
  const { has, toggle } = useWishlist();
  const [index, setIndex] = useState(0);
  const liked = has(product.id);
  const reduce = useReducedMotion();
  const color = product.colors[index] ?? product.colors[0];
  const sizes = productSizes(product);
  const basis = sizes.includes("single")
    ? "Single size"
    : sizes[0]
      ? sizeMeta[sizes[0]].label
      : "";
  const was = wasPrice(product.price, product.compareAt);
  const off = offPercent(product.price, product.compareAt);
  const category = categoryInfo(product.category);
  const detailHref = `/product/${product.id}`;
  const scene = useMemo(() => sceneFor(product), [product]);
  const hoverScene = useMemo(() => hoverSceneFor(product, scene), [product, scene]);
  const stockLeft = Math.max(0, Math.floor(product.stock ?? 0));
  const outOfStock = stockLeft <= 0;

  return (
    <motion.article
      className="pcard"
      variants={reduce ? undefined : fadeUp}
      whileHover={reduce ? undefined : { y: -3 }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
    >
      <div className="pcard__media">
        <Link href={detailHref} className="pcard__photo" aria-label={`Open ${product.name}`}>
          <Image
            src={scene}
            alt={product.name}
            fill
            sizes="(max-width: 719px) 50vw, (max-width: 1099px) 33vw, 25vw"
            className="pcard__img pcard__img--base"
          />
          <Image
            src={hoverScene}
            alt=""
            fill
            sizes="(max-width: 719px) 50vw, (max-width: 1099px) 33vw, 25vw"
            className="pcard__img pcard__img--hover"
            aria-hidden
          />
          <span
            className="pcard__wash"
            style={{
              background: color
                ? `linear-gradient(160deg, ${color.hex}99, transparent 70%)`
                : undefined,
            }}
            aria-hidden
          />
          <span className="pcard__veil" aria-hidden />
        </Link>

        {outOfStock ? (
          <span className="pcard__tag" data-tone="ink">
            Out of stock · Coming soon
          </span>
        ) : product.tag ? (
          <span className="pcard__tag" data-tone={tagTone(product.tag)}>
            {product.tag}
          </span>
        ) : null}

        <span className="pcard__save">Save {off}%</span>

        <button
          type="button"
          className={cn("pcard__like", liked && "is-liked")}
          aria-label={
            liked ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`
          }
          aria-pressed={liked}
          onClick={() => toggle(product.id)}
        >
          <IconHeart filled={liked} />
        </button>

        <div className="pcard__actions">
          <Link href={detailHref} className="pcard__check">
            <IconBag />
            <span>{outOfStock ? "Coming soon" : "Check this"}</span>
          </Link>
          <button type="button" className="pcard__view" onClick={() => setProductId(product.id)}>
            View
          </button>
        </div>
      </div>

      <div className="pcard__body">
        <p className="pcard__meta">
          {fabricMeta[product.fabric].label} · {category.label}
        </p>
        <h3 className="pcard__title">
          <Link href={detailHref}>{product.name}</Link>
        </h3>
        {product.includes ? <p className="pcard__includes">{product.includes}</p> : null}
        <p className="pcard__price">
          <s>{inr(was)}</s>
          <strong>{inr(product.price)}</strong>
          <span className="pcard__off">{off}% off</span>
        </p>
        <div className="pcard__swatches" role="group" aria-label={`Colours for ${product.name}`}>
          {product.colors.slice(0, 5).map((swatch, swatchIndex) => (
            <button
              key={swatch.id}
              type="button"
              className={cn("pcard__swatch", swatchIndex === index && "is-active")}
              style={{ background: swatch.hex }}
              aria-label={swatch.name}
              aria-pressed={swatchIndex === index}
              onClick={() => setIndex(swatchIndex)}
            />
          ))}
        </div>
        <div className="pcard__sizes" aria-label="Available sizes">
          {sizes.map((size) => (
            <span key={size} className="pcard__size-chip">
              {sizeMeta[size].label}
            </span>
          ))}
        </div>
        <p className="pcard__from">
          <span>
            From {basis.toLowerCase()} · {color?.name}
          </span>
          <span className={outOfStock ? "pcard__stock is-out" : "pcard__stock"}>
            {outOfStock ? "Out of stock" : `${stockLeft} left`}
          </span>
        </p>
      </div>
    </motion.article>
  );
}
