"use client";

import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ProductCard } from "@/components/product-card";
import { fabricMeta, productSizes, sizeMeta } from "@/lib/catalog";
import { inr, sizedPrice } from "@/lib/pricing";
import { site } from "@/lib/site";
import { cn } from "@/lib/cn";
import type { PublicReview, ReviewSummary } from "@/backend/reviews";
import type { Product } from "@/lib/types";

type Tab = "description" | "features" | "care" | "size";

const TABS: { id: Tab; label: string }[] = [
  { id: "description", label: "Description" },
  { id: "features", label: "Features & specs" },
  { id: "care", label: "Care & washing" },
  { id: "size", label: "Size & delivery" },
];

const ease = [0.22, 1, 0.36, 1] as const;

function Reveal({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.section
      id={id}
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease }}
    >
      {children}
    </motion.section>
  );
}

function Stars({ value, size = 16 }: { value: number; size?: number }) {
  return (
    <span className="pd-stars" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => {
        const fill = Math.max(0, Math.min(1, value - (i - 1)));
        return (
          <svg key={i} width={size} height={size} viewBox="0 0 24 24" aria-hidden>
            <defs>
              <linearGradient id={`pd-star-${i}-${Math.round(fill * 100)}`}>
                <stop offset={`${fill * 100}%`} stopColor="currentColor" />
                <stop offset={`${fill * 100}%`} stopColor="transparent" />
              </linearGradient>
            </defs>
            <path
              d="M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.3l-5.7 3 1.1-6.3L2.8 9.5l6.4-.9L12 2.8z"
              fill={`url(#pd-star-${i}-${Math.round(fill * 100)})`}
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
          </svg>
        );
      })}
    </span>
  );
}

function Highlights({ product }: { product: Product }) {
  const items = [
    { title: fabricMeta[product.fabric].label, line: fabricMeta[product.fabric].line },
    { title: `Free shipping over ${inr(site.freeShippingAt)}`, line: `${inr(site.shippingFee)} below that line` },
    { title: "Cash on delivery", line: "Or pay online with UPI, card, netbanking" },
    { title: "Made in India", line: "From the Chhatrapati Sambhajinagar studio" },
  ];
  return (
    <Reveal className="pd-highlights">
      {items.map((item, index) => (
        <motion.div
          key={item.title}
          className="pd-highlight"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: index * 0.07, ease }}
        >
          <span className="pd-highlight__dot" aria-hidden />
          <div>
            <strong>{item.title}</strong>
            <span>{item.line}</span>
          </div>
        </motion.div>
      ))}
    </Reveal>
  );
}

function DetailTabs({ product, categoryLabel }: { product: Product; categoryLabel: string }) {
  const [tab, setTab] = useState<Tab>("description");
  const sizes = productSizes(product);
  const fabric = fabricMeta[product.fabric];

  const specs: [string, string][] = [
    ["Fabric", `${fabric.label} — ${fabric.line}`],
    ["Set contents", product.includes],
    ["Sizes", sizes.map((s) => sizeMeta[s].label).join(", ")],
    ["Colours", product.colors.map((c) => c.name).join(", ")],
    ["Collection", categoryLabel],
    ["Product code", product.id.toUpperCase()],
  ];

  return (
    <Reveal className="pd-tabs">
      <div className="pd-tabs__bar" role="tablist" aria-label="Product details">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            className={cn("pd-tabs__tab", tab === item.id && "is-on")}
            onClick={() => setTab(item.id)}
          >
            {item.label}
            {tab === item.id ? (
              <motion.span layoutId="pd-tab-line" className="pd-tabs__line" transition={{ type: "spring", stiffness: 420, damping: 36 }} />
            ) : null}
          </button>
        ))}
      </div>

      <div className="pd-tabs__panel">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            role="tabpanel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.35, ease } }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.18 } }}
          >
            {tab === "description" ? (
              <div className="pd-copy">
                <p className="pd-copy__lead">{product.summary}</p>
                {product.description && product.description.trim() !== product.summary.trim() ? (
                  <p>{product.description}</p>
                ) : null}
                <p>{fabric.guide}</p>
                <p className="pd-copy__includes">
                  <strong>In the box:</strong> {product.includes}.
                </p>
              </div>
            ) : null}

            {tab === "features" ? (
              <div className="pd-features">
                {product.features.length > 0 ? (
                  <ul className="pd-features__list">
                    {product.features.map((feature, i) => (
                      <motion.li
                        key={feature}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05, duration: 0.3 }}
                      >
                        {feature}
                      </motion.li>
                    ))}
                  </ul>
                ) : null}
                <dl className="pd-specs">
                  {specs.map(([label, value]) => (
                    <div key={label} className="pd-specs__row">
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}

            {tab === "care" ? (
              <div className="pd-copy">
                <p className="pd-copy__lead">{product.care ?? fabric.care}</p>
                <ul className="pd-features__list">
                  <li>Wash before first use to settle the dye and soften the cloth.</li>
                  <li>Wash dark and light colours separately.</li>
                  <li>Dry in the shade to keep colours clear for longer.</li>
                </ul>
                <p>
                  Full washing notes for every fabric are on the <Link href="/care">care page</Link>.
                </p>
              </div>
            ) : null}

            {tab === "size" ? (
              <div className="pd-size">
                <table className="pd-size__table">
                  <thead>
                    <tr>
                      <th>Size</th>
                      <th>Dimensions</th>
                      <th>Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sizes.map((s) => (
                      <tr key={s}>
                        <td>{sizeMeta[s].label}</td>
                        <td>{sizeMeta[s].detail}</td>
                        <td>{inr(sizedPrice(product.price, s))}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {product.sizeDetail ? <p>{product.sizeDetail}</p> : null}
                <p>
                  Shipping is {inr(site.shippingFee)} below {inr(site.freeShippingAt)} and free above it.
                  Cash on delivery is available at checkout. Measurements for every size are on the{" "}
                  <Link href="/size-guide">size guide</Link>, and delivery details are on{" "}
                  <Link href="/shipping">shipping &amp; returns</Link>.
                </p>
              </div>
            ) : null}
          </motion.div>
        </AnimatePresence>
      </div>
    </Reveal>
  );
}

function Reviews({
  product,
  initial,
}: {
  product: Product;
  initial: { reviews: PublicReview[]; summary: ReviewSummary };
}) {
  const reduce = useReducedMotion();
  const [data, setData] = useState(initial);
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [thanks, setThanks] = useState(false);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch("/api/auth/me")
      .then((res) => alive && setSignedIn(res.ok))
      .catch(() => alive && setSignedIn(false));
    fetch(`/api/reviews?productId=${encodeURIComponent(product.id)}`, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((fresh: typeof initial | null) => {
        if (alive && fresh?.reviews && fresh.summary) setData(fresh);
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [product.id]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!rating) {
      setError("Choose a star rating.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id, rating, title, body }),
      });
      const payload = (await res.json().catch(() => null)) as
        | ({ error?: string } & Partial<typeof initial>)
        | null;
      if (!res.ok || !payload?.reviews || !payload.summary) {
        setError(payload?.error ?? "Could not post your review.");
        return;
      }
      setData({ reviews: payload.reviews, summary: payload.summary });
      setOpen(false);
      setThanks(true);
      setRating(0);
      setTitle("");
      setBody("");
    } catch {
      setError("Network error. Try again.");
    } finally {
      setBusy(false);
    }
  }

  const { summary, reviews } = data;
  const visible = showAll ? reviews : reviews.slice(0, 4);

  return (
    <Reveal className="pd-reviews" id="reviews">
      <div className="pd-section-head">
        <p className="pd-eyebrow">Customer reviews</p>
        <h2>What buyers say</h2>
      </div>

      <div className="pd-reviews__grid">
        <aside className="pd-reviews__summary">
          {summary.count > 0 ? (
            <>
              <p className="pd-reviews__avg">{summary.average.toFixed(1)}</p>
              <Stars value={summary.average} size={20} />
              <p className="pd-reviews__count">
                Based on {summary.count} {summary.count === 1 ? "review" : "reviews"}
              </p>
              <ul className="pd-reviews__bars">
                {([5, 4, 3, 2, 1] as const).map((star) => {
                  const n = summary.breakdown[star];
                  const pct = summary.count ? (n / summary.count) * 100 : 0;
                  return (
                    <li key={star}>
                      <span>{star}★</span>
                      <span className="pd-reviews__track">
                        <motion.span
                          className="pd-reviews__fill"
                          initial={{ width: reduce ? `${pct}%` : 0 }}
                          whileInView={{ width: `${pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, ease }}
                        />
                      </span>
                      <span>{n}</span>
                    </li>
                  );
                })}
              </ul>
            </>
          ) : (
            <>
              <Stars value={0} size={20} />
              <p className="pd-reviews__count">No reviews yet</p>
              <p className="pd-muted">
                Bought this piece? Your review helps the next buyer choose the right cloth and size.
              </p>
            </>
          )}

          {signedIn === false ? (
            <Link className="pd-btn" href="/login">
              Sign in to write a review
            </Link>
          ) : (
            <button
              type="button"
              className="pd-btn"
              onClick={() => {
                setOpen((v) => !v);
                setThanks(false);
              }}
              disabled={signedIn === null}
            >
              {open ? "Close" : "Write a review"}
            </button>
          )}
        </aside>

        <div className="pd-reviews__main">
          <AnimatePresence initial={false}>
            {thanks ? (
              <motion.p
                key="thanks"
                className="pd-alert pd-alert--ok"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
              >
                Thank you — your review is live.
              </motion.p>
            ) : null}

            {open ? (
              <motion.form
                key="form"
                className="pd-review-form"
                onSubmit={submit}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto", transition: { duration: 0.4, ease } }}
                exit={{ opacity: 0, height: 0, transition: { duration: 0.25 } }}
              >
                <div className="pd-review-form__stars" onMouseLeave={() => setHover(0)}>
                  <span>Your rating</span>
                  <div>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <motion.button
                        key={n}
                        type="button"
                        aria-label={`${n} star${n > 1 ? "s" : ""}`}
                        className={cn("pd-star-pick", n <= (hover || rating) && "is-on")}
                        onMouseEnter={() => setHover(n)}
                        onClick={() => setRating(n)}
                        whileTap={{ scale: 0.85 }}
                        whileHover={{ scale: 1.15 }}
                      >
                        ★
                      </motion.button>
                    ))}
                  </div>
                </div>
                <label className="pd-input">
                  <span>Title</span>
                  <input
                    value={title}
                    maxLength={120}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Soft, true to colour"
                  />
                </label>
                <label className="pd-input">
                  <span>Your review</span>
                  <textarea
                    value={body}
                    maxLength={2000}
                    rows={4}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="How did the cloth feel, wash, and fit your bed?"
                    required
                  />
                </label>
                {error ? <p className="pd-alert pd-alert--error">{error}</p> : null}
                <button className="pd-btn pd-btn--solid" type="submit" disabled={busy}>
                  {busy ? "Posting…" : "Post review"}
                </button>
              </motion.form>
            ) : null}
          </AnimatePresence>

          {reviews.length === 0 && !open ? (
            <div className="pd-empty">
              <p>Be the first to review {product.name}.</p>
            </div>
          ) : null}

          <ul className="pd-review-list">
            <AnimatePresence initial={false}>
              {visible.map((review) => (
                <motion.li
                  key={review.id}
                  className="pd-review"
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease }}
                >
                  <div className="pd-review__head">
                    <span className="pd-review__avatar" aria-hidden>
                      {review.name.charAt(0).toUpperCase()}
                    </span>
                    <div>
                      <strong>{review.name}</strong>
                      <span className="pd-review__meta">
                        Verified customer ·{" "}
                        {new Date(review.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                    <Stars value={review.rating} size={14} />
                  </div>
                  {review.title ? <h3>{review.title}</h3> : null}
                  <p>{review.body}</p>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          {reviews.length > 4 ? (
            <button type="button" className="pd-link" onClick={() => setShowAll((v) => !v)}>
              {showAll ? "Show fewer reviews" : `Show all ${reviews.length} reviews`}
            </button>
          ) : null}
        </div>
      </div>
    </Reveal>
  );
}

function Faqs({ product }: { product: Product }) {
  const [open, setOpen] = useState<number | null>(0);
  const sizes = productSizes(product);
  const fabric = fabricMeta[product.fabric];

  const items: { q: string; a: React.ReactNode }[] = [
    {
      q: "What exactly is in the box?",
      a: <p>{product.name} includes {product.includes}. Anything not listed here is not part of the set.</p>,
    },
    {
      q: "Which size should I choose?",
      a: (
        <p>
          {sizes.length > 1
            ? `Available in ${sizes.map((s) => `${sizeMeta[s].label} (${sizeMeta[s].detail})`).join(", ")}. If you are between sizes, take the larger one.`
            : `This piece comes in one house size: ${sizeMeta[sizes[0]].detail}.`}{" "}
          See the <Link href="/size-guide">size guide</Link> for mattress measurements.
        </p>
      ),
    },
    {
      q: `How do I wash ${fabric.label.toLowerCase()}?`,
      a: <p>{product.care ?? fabric.care}</p>,
    },
    {
      q: "Will the colour match the photo?",
      a: (
        <p>
          We photograph in daylight, but screens differ. The colour name on the product ({product.colors.map((c) => c.name).join(", ")}) is
          the best guide. For an exact match, message the studio on WhatsApp before ordering.
        </p>
      ),
    },
    {
      q: "How much is shipping, and can I pay on delivery?",
      a: (
        <p>
          Shipping is {inr(site.shippingFee)} below {inr(site.freeShippingAt)} of merchandise and free above it. Cash on
          delivery and online payment (UPI, card, netbanking) are both available at checkout.
        </p>
      ),
    },
    {
      q: "What if something is wrong with my order?",
      a: (
        <p>
          Contact the studio with your order number and a photo. Delivery and return terms are on the{" "}
          <Link href="/shipping">shipping &amp; returns</Link> page.
        </p>
      ),
    },
  ];

  return (
    <Reveal className="pd-faq">
      <div className="pd-section-head">
        <p className="pd-eyebrow">Good to know</p>
        <h2>Frequently asked questions</h2>
      </div>
      <ul className="pd-faq__list">
        {items.map((item, index) => {
          const isOpen = open === index;
          return (
            <li key={item.q} className={cn("pd-faq__item", isOpen && "is-open")}>
              <button
                type="button"
                className="pd-faq__q"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : index)}
              >
                <span>{item.q}</span>
                <motion.span
                  className="pd-faq__icon"
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.25 }}
                  aria-hidden
                >
                  +
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    className="pd-faq__a"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1, transition: { duration: 0.35, ease } }}
                    exit={{ height: 0, opacity: 0, transition: { duration: 0.22 } }}
                  >
                    <div className="pd-faq__inner">{item.a}</div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
      <p className="pd-muted">
        More answers on the <Link href="/faq">FAQ page</Link>.
      </p>
    </Reveal>
  );
}

function Related({ products, title }: { products: Product[]; title: string }) {
  const track = useRef<HTMLDivElement>(null);
  if (products.length === 0) return null;

  function scroll(dir: -1 | 1) {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  }

  return (
    <Reveal className="pd-related">
      <div className="pd-section-head pd-section-head--row">
        <div>
          <p className="pd-eyebrow">You may also like</p>
          <h2>{title}</h2>
        </div>
        <div className="pd-related__arrows">
          <button type="button" aria-label="Previous products" onClick={() => scroll(-1)}>
            ‹
          </button>
          <button type="button" aria-label="Next products" onClick={() => scroll(1)}>
            ›
          </button>
        </div>
      </div>
      <div className="pd-related__track" ref={track}>
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            className="pd-related__item"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: Math.min(index, 4) * 0.08, ease }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>
    </Reveal>
  );
}

export function ProductDetails({
  product,
  categoryLabel,
  related,
  reviews,
}: {
  product: Product;
  categoryLabel: string;
  related: Product[];
  reviews: { reviews: PublicReview[]; summary: ReviewSummary };
}) {
  return (
    <div className="pd wrap">
      <Highlights product={product} />
      <Reviews product={product} initial={reviews} />
      <Faqs product={product} />
      <Related products={related} title={`More from ${categoryLabel}`} />
    </div>
  );
}
