"use client";

import Image from "next/image";
import Link from "next/link";
import type { PageBanner } from "@/backend/banners";
import { Crumbs } from "@/components/blocks";
import { FabricGuide, OrderFacts } from "@/components/home-sections";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";
import { PRODUCT_LINES } from "@/lib/product-lines";
import { site } from "@/lib/site";

function TextileIllustration() {
  return (
    <svg viewBox="0 0 220 300" role="img" aria-label="Illustration of folded bedding and a plant">
      <path d="M28 259h164" className="about-art__ground" />
      <path d="M54 218h112v35H54z" className="about-art__box" />
      <path d="M47 196c0-8 7-14 15-14h96c8 0 15 6 15 14v18H47z" className="about-art__fold about-art__fold--gold" />
      <path d="M58 171c0-8 7-14 15-14h77c8 0 14 6 14 14v20H58z" className="about-art__fold about-art__fold--cream" />
      <path d="M73 147c0-7 6-12 13-12h51c7 0 13 5 13 12v18H73z" className="about-art__fold about-art__fold--rose" />
      <path d="M110 135v-72m0 33c-20 0-31-13-31-27 18 0 29 9 31 27Zm0-13c1-20 13-31 29-32 0 17-10 29-29 32Zm-1 34c-17-1-27-11-28-25 15 0 25 9 28 25Zm1-10c2-16 12-25 26-26 0 15-9 24-26 26Z" className="about-art__plant" />
      <path d="M91 63h38l-4 21H95z" className="about-art__pot" />
      <path d="M68 224h84" className="about-art__detail" />
      <circle cx="167" cy="93" r="19" className="about-art__sun" />
      <path d="M159 93h16m-8-8v16" className="about-art__sun-line" />
    </svg>
  );
}

function BedroomIllustration() {
  return (
    <svg viewBox="0 0 220 300" role="img" aria-label="Illustration of a softly made bed">
      <path d="M26 258h168" className="about-art__ground" />
      <path d="M44 159v91m132-91v91" className="about-art__bed-line" />
      <path d="M44 196h132v48H44z" className="about-art__bed" />
      <path d="M53 174c0-9 7-16 16-16h109v38H53z" className="about-art__duvet" />
      <path d="M67 166h36v20H67z" className="about-art__pillow" />
      <path d="M109 166h36v20h-36z" className="about-art__pillow" />
      <path d="M110 192v50m-49-37c20 10 36 11 49 10 19-2 36-8 54-18" className="about-art__stitch" />
      <path d="M67 130h86m-75-10v10m64-10v10" className="about-art__shelf" />
      <path d="M83 115c0-12 9-22 20-22s20 10 20 22" className="about-art__lamp" />
      <path d="M103 93V78m-10 38h20" className="about-art__lamp-line" />
      <path d="M156 129c0-9 6-15 14-15s14 6 14 15" className="about-art__plant" />
      <path d="M166 114c-10-10-8-20-1-25 7 6 8 15 1 25Zm4 0c-1-12 5-20 13-20 2 9-3 17-13 20Z" className="about-art__plant" />
      <circle cx="50" cy="82" r="13" className="about-art__sun" />
      <path d="M46 82h8m-4-4v8" className="about-art__sun-line" />
    </svg>
  );
}

const STATS = [
  { value: "2019", label: "House founded", detail: site.city },
  { value: "9", label: "Product lines", detail: "Sheets to comforters" },
  { value: "3", label: "Bed sizes", detail: "Single, double, king" },
  { value: "COD", label: "Pay your way", detail: "Cash or online" },
];

const TIMELINE = [
  {
    year: "2019",
    title: "The house opens",
    copy: `Indibeds begins in ${site.city} with a simple promise: bedding should feel as clear as the bed it is meant for.`,
  },
  {
    year: "Cloth first",
    title: "Collections take shape",
    copy: "Solid sheets, ethnic ceremony sets, trendy prints, dohars, bedspreads, pillows, cushions, and comforters grow into named rooms.",
  },
  {
    year: "Today",
    title: "Shop with the details in view",
    copy: "Every product page lists set contents, size pricing, fabric, and care — so you can choose without guessing in a chat thread.",
  },
];

const SEAL = [
  {
    word: "Comfort",
    copy: "Cloth chosen for the night you actually sleep in — cotton that stays dry, flannel for cold rooms, dohars for the AC.",
  },
  {
    word: "Design",
    copy: "Colour is decided on a bed, not a thumbnail. Solids stay quiet. Prints and ethnic sets carry the room.",
  },
  {
    word: "Elegance",
    copy: "Wedding rooms can be deep maroon or quiet ivory. Everyday beds can stay calm. Neither has to shout.",
  },
  {
    word: "Quality",
    copy: "Set contents, the size the price belongs to, and how to wash the cloth are written on the product — not hidden.",
  },
];

const PROMISES = [
  { title: "Clear size pricing", copy: "Single, double, and king each show their own price before you add to bag." },
  { title: "Free shipping from ₹1,499", copy: `Below that line, shipping is ₹${site.shippingFee}. The bag shows how far you are.` },
  { title: "Cash on delivery", copy: "Pay when the parcel arrives, or choose UPI, card, or netbanking." },
  { title: "Studio hours", copy: `${site.hours}. Call, WhatsApp, or write — a person answers in that window.` },
];

export function AboutPage({ banner }: { banner: PageBanner }) {
  return (
    <article className="page-stack category-page about-page">
      <header className="category-hero category-hero--media about-hero">
        <Image
          src={banner.image}
          alt={banner.imageAlt}
          fill
          preload
          sizes="100vw"
          className="category-hero__bg"
        />
        <span className="category-hero__veil" aria-hidden />
        <div className="category-hero__copy wrap">
          <p className="eyebrow">{banner.eyebrow}</p>
          <h1 className="category-hero__title">{banner.title}</h1>
          <p className="category-hero__lede">{banner.lede}</p>
          <div className="about-hero__actions">
            <Link className="btn btn-solid" href="/solid-bedsheets">
              Shop the house
            </Link>
            <Link className="btn about-hero__ghost" href="/contact">
              Talk to the studio
            </Link>
          </div>
        </div>
      </header>

      <div className="category-page__crumbs">
        <Crumbs items={[{ label: "About Us" }]} />
      </div>

      <Reveal>
        <section className="about-stats wrap" aria-label="Indibeds at a glance">
          {STATS.map((item) => (
            <article key={item.label} className="about-stat">
              <strong>{item.value}</strong>
              <span>{item.label}</span>
              <small>{item.detail}</small>
            </article>
          ))}
        </section>
      </Reveal>

      <section className="about-story-wrap" aria-labelledby="about-story-title">
        <Reveal className="about-story-art about-story-art--left" delay={0.08}>
          <TextileIllustration />
        </Reveal>
        <Reveal className="about-story">
          <p className="eyebrow">A little about our house</p>
          <h2 id="about-story-title">Made for the feeling of coming home</h2>
          <p className="about-story__lead">
            Indibeds began in {site.established} in {site.city} with a simple idea: choosing bedding
            should feel as comfortable as the bed itself.
          </p>
          <p>
            A bed is part of the everyday rhythm of a home. It is where the day begins, where family
            gathers, and where a room can feel entirely its own. We built Indibeds around that thought,
            bringing together bedding in colours, patterns, textures, and sizes for different homes and
            different ways of living.
          </p>
          <p>
            From calm solid sheets and expressive ethnic prints to light dohars, bedspreads, pillows,
            cushions, and comforters, our collections are made to help you shape a room that feels
            personal. Whether you are refreshing your own room, preparing a guest bed, or choosing a
            thoughtful gift, we want the search to feel welcoming and straightforward.
          </p>
          <p>
            We believe good shopping starts with clear information. Our product pages help you compare
            available sizes, materials, set contents, and prices before you decide. If you need help
            choosing, our team is here to talk it through with you.
          </p>
          <div className="about-story__signature">
            <span>With care,</span>
            <strong>The Indibeds team</strong>
            <span>
              {site.city} · Est. {site.established}
            </span>
          </div>
        </Reveal>
        <Reveal className="about-story-art about-story-art--right" delay={0.12}>
          <BedroomIllustration />
        </Reveal>
      </section>

      <section className="about-timeline wrap" aria-labelledby="about-timeline-title">
        <Reveal className="about-section-heading">
          <p className="eyebrow">How the house grew</p>
          <h2 id="about-timeline-title">A short story, told in order</h2>
          <p>From a first collection in {site.city} to a shop that keeps size, cloth, and price in the open.</p>
        </Reveal>
        <Stagger className="about-timeline__list" premium>
          {TIMELINE.map((item, index) => (
            <StaggerItem key={item.title} className="about-timeline__item" premium>
              <em>{String(index + 1).padStart(2, "0")}</em>
              <span>{item.year}</span>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="about-seal wrap" aria-labelledby="about-seal-title">
        <Reveal className="about-section-heading">
          <p className="eyebrow">Four words on the seal</p>
          <h2 id="about-seal-title">What guides every bed we list</h2>
          <p>Comfort, design, elegance, and quality — the same words the house has used since 2019.</p>
        </Reveal>
        <Stagger className="about-seal__grid" premium>
          {SEAL.map((item) => (
            <StaggerItem key={item.word} premium>
              <article className="about-seal__card">
                <h3>{item.word}</h3>
                <p>{item.copy}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="about-collections wrap" aria-labelledby="about-collections-title">
        <Reveal className="about-section-heading">
          <p className="eyebrow">Find your kind of comfort</p>
          <h2 id="about-collections-title">Explore the Indibeds collection</h2>
          <p>Open a room, read the cloth and sizes, then choose the piece that belongs on your bed.</p>
        </Reveal>
        <Stagger className="about-collections__grid about-collections__grid--media" premium>
          {PRODUCT_LINES.map((line) => (
            <StaggerItem key={line.id} premium>
              <Link href={line.href} className="about-collection about-collection--media">
                <span className="about-collection__media">
                  <Image src={line.image} alt="" fill sizes="(max-width: 720px) 100vw, 33vw" />
                </span>
                <span>{line.eyebrow}</span>
                <strong>{line.label}</strong>
                <small>{line.blurb}</small>
                <span className="about-collection__arrow" aria-hidden>
                  ↗
                </span>
              </Link>
            </StaggerItem>
          ))}
          <StaggerItem premium>
            <Link href="/the-1500-store" className="about-collection about-collection--media about-collection--featured">
              <span className="about-collection__media">
                <Image src="/collections/store.jpg" alt="" fill sizes="(max-width: 720px) 100vw, 33vw" />
              </span>
              <span>Thoughtful finds</span>
              <strong>The 1500 Store</strong>
              <small>Honest starting prices for a first set or a guest bed</small>
              <span className="about-collection__arrow" aria-hidden>
                ↗
              </span>
            </Link>
          </StaggerItem>
        </Stagger>
      </section>

      <section className="about-promise wrap" aria-labelledby="about-promise-title">
        <Reveal className="about-section-heading">
          <p className="eyebrow">Shopping, made familiar</p>
          <h2 id="about-promise-title">What you can count on</h2>
        </Reveal>
        <Stagger className="about-promise__grid">
          {PROMISES.map((item) => (
            <StaggerItem key={item.title}>
              <article>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <Reveal>
        <section className="about-contact wrap" aria-labelledby="about-contact-title">
          <div>
            <p className="eyebrow">We’re here to help</p>
            <h2 id="about-contact-title">A question about your bed?</h2>
            <p>Talk with our team about a product, an order, or finding the right piece for your home.</p>
          </div>
          <div className="about-contact__details">
            <p>
              <strong>Visit</strong>
              <span>
                {site.city}, {site.region}, {site.country}
              </span>
            </p>
            <p>
              <strong>Call</strong>
              <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
            </p>
            <p>
              <strong>Email</strong>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <p>
              <strong>Hours</strong>
              <span>{site.hours}</span>
            </p>
            <Link className="btn btn-solid" href="/contact">
              Contact Indibeds
            </Link>
          </div>
        </section>
      </Reveal>

      <OrderFacts />
      <FabricGuide />
    </article>
  );
}
