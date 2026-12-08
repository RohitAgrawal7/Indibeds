"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { fabricMeta, fabricOrder, heroLook } from "@/lib/catalog";
import { BedScene } from "@/components/cloth";
import { inr } from "@/lib/pricing";
import { useStore } from "@/components/store";
import { scrollToShop } from "@/lib/journey";
import { easeOut, fadeUp } from "@/lib/motion";
import type { FabricId } from "@/lib/types";

export function Hero() {
  const { cloth, setCloth, setGridFabric } = useStore();
  const { product, color } = heroLook(cloth);
  const reduce = useReducedMotion();

  function shopThis() {
    setGridFabric(cloth);
    scrollToShop(Boolean(reduce));
  }

  return (
    <section className="hero wrap">
      <motion.div
        className="hero-copy"
        initial={reduce ? false : "hidden"}
        animate="show"
        variants={fadeUp}
      >
        <p className="eyebrow">Est. 2019 · {fabricMeta[cloth].label}</p>
        <h1>Indibeds</h1>
        <p className="lede">
          Contemporary · Eclectic · Classic. Tap a cloth — the sheet and pillows change at once, with the
          starting price under the name. Open a card for size, colour, and what you save before it
          goes in the bag.
        </p>
        <p className="selected" aria-live="polite">
          <span className="selected-k">Selected</span>
          <strong>{fabricMeta[cloth].label}</strong>
          <span>
            {product.name} · starts at {inr(product.price)}
          </span>
        </p>
        <p className="note m-0">{fabricMeta[cloth].line}</p>
        <div className="hero-actions">
          <button className="btn btn-solid" type="button" onClick={shopThis}>
            Shop this cloth
          </button>
          <Link className="btn btn-line" href="/the-1500-store">
            The 1500 Store
          </Link>
          <Link className="btn btn-line" href="/size-guide">
            Size guide
          </Link>
        </div>
      </motion.div>

      <div className="hero-stage">
        <motion.div
          className="bed-stage"
          key={cloth}
          initial={reduce ? false : { opacity: 0.55, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1, transition: easeOut }}
        >
          <BedScene
            color={color.hex}
            pattern={color.pattern}
            fabricLabel={fabricMeta[cloth].label}
          />
        </motion.div>
        <p className="stage-caption">
          Sheet, pillows, and the fold at the foot follow the cloth. These are colour studies until
          studio photographs are added.
        </p>
        <div className="chip-row" role="group" aria-label="Choose a fabric">
          {fabricOrder.map((id) => (
            <FabricChip key={id} id={id} pressed={cloth === id} onPick={setCloth} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FabricChip({
  id,
  pressed,
  onPick,
}: {
  id: FabricId;
  pressed: boolean;
  onPick: (id: FabricId) => void;
}) {
  return (
    <button type="button" className="chip" aria-pressed={pressed} onClick={() => onPick(id)}>
      {fabricMeta[id].label}
    </button>
  );
}
