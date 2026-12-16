"use client";

/**
 * ShopByCollection
 * -----------------------------------------------------------------------------
 * Full-bleed image cards: hover wipes a second photo and lifts copy as an overlay.
 */

import { motion, useReducedMotion } from "motion/react";
import { PRODUCT_LINES } from "@/lib/product-lines";
import { cardRise, easeOut, fadeUp, staggerPremium } from "@/lib/motion";

export interface CollectionItem {
  title: string;
  description: string;
  detail: string;
  href: string;
  desktopImage: string;
  mobileImage: string;
  hoverImage: string;
  alt?: string;
  buttonLabel?: string;
}

export interface ShopByCollectionProps {
  items?: CollectionItem[];
  assetBaseUrl?: string;
  className?: string;
}

function resolveSrc(src: string, baseUrl: string): string {
  if (!baseUrl) return src;
  if (src.startsWith("/") && !src.startsWith("//")) {
    return `${baseUrl.replace(/\/+$/, "")}${src}`;
  }
  return src;
}

export const DEFAULT_COLLECTIONS: CollectionItem[] = PRODUCT_LINES.map((line) => ({
  title: line.label,
  description: line.blurb,
  detail: line.lede,
  href: line.href,
  desktopImage: line.image,
  mobileImage: line.image,
  hoverImage: line.hoverImage,
  buttonLabel: "Explore",
  alt: line.label,
}));

function ProductCard({
  item,
  assetBaseUrl,
  reduce,
  index,
}: {
  item: CollectionItem;
  assetBaseUrl: string;
  reduce: boolean | null;
  index: number;
}) {
  const primary = resolveSrc(item.mobileImage, assetBaseUrl);
  const hover = resolveSrc(item.hoverImage, assetBaseUrl);
  const wipe = index % 2 === 0 ? "left" : "right";

  return (
    <motion.div
      role="listitem"
      className="sbc-card-wrap"
      variants={reduce ? undefined : cardRise}
    >
      <a
        className={`sbc-card sbc-card--wipe-${wipe}`}
        href={item.href}
        aria-label={`${item.title}. ${item.description}`}
      >
        <div className="sbc-card__stage" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="sbc-card__img sbc-card__img--base" src={primary} alt="" loading="lazy" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="sbc-card__img sbc-card__img--hover" src={hover} alt="" loading="lazy" />
          <div className="sbc-card__veil" />
        </div>

        <div className="sbc-card__copy">
          <p className="sbc-card__kicker">{item.description}</p>
          <h3 className="sbc-card__title">{item.title}</h3>
          <p className="sbc-card__detail">{item.detail}</p>
          <span className="sbc-card__cta">{item.buttonLabel ?? "Explore"}</span>
        </div>
      </a>
    </motion.div>
  );
}

export default function ShopByCollection({
  items = DEFAULT_COLLECTIONS,
  assetBaseUrl = "",
  className = "",
}: ShopByCollectionProps) {
  const reduce = useReducedMotion();
  if (items.length === 0) return null;

  const perRow = 5;
  const rowOne = items.slice(0, perRow);
  const rowTwo = items.slice(perRow);

  return (
    <section className={`shop-by-product${className ? ` ${className}` : ""}`}>
      <div className="wrap shop-by-product__inner">
        <motion.header
          className="shop-by-product__head"
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          variants={reduce ? undefined : fadeUp}
          transition={easeOut}
        >
          <p className="eyebrow">Our products</p>
          <h2 className="shop-by-product__title">Shop by product</h2>
          <p className="shop-by-product__lede">
            Hover a line to see another look — then open the room.
          </p>
        </motion.header>

        <div className="shop-by-product__rows">
          <motion.div
            className="shop-by-product__row shop-by-product__row--5"
            role="list"
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.18 }}
            variants={reduce ? undefined : staggerPremium}
          >
            {rowOne.map((item, index) => (
              <ProductCard
                key={`${item.href}-${index}`}
                item={item}
                assetBaseUrl={assetBaseUrl}
                reduce={reduce}
                index={index}
              />
            ))}
          </motion.div>

          {rowTwo.length > 0 ? (
            <motion.div
              className="shop-by-product__row shop-by-product__row--rest"
              role="list"
              style={{ ["--sbc-cols" as string]: String(rowTwo.length) }}
              initial={reduce ? false : "hidden"}
              whileInView="show"
              viewport={{ once: true, amount: 0.18 }}
              variants={
                reduce
                  ? undefined
                  : {
                      hidden: {},
                      show: {
                        transition: { staggerChildren: 0.11, delayChildren: 0.06 },
                      },
                    }
              }
            >
              {rowTwo.map((item, index) => (
                <ProductCard
                  key={`${item.href}-${index}`}
                  item={item}
                  assetBaseUrl={assetBaseUrl}
                  reduce={reduce}
                  index={index + perRow}
                />
              ))}
            </motion.div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
