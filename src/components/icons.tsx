export function IconCart() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">
      <path
        d="M6 7h15l-1.6 8.2a2 2 0 0 1-2 1.6H9.2a2 2 0 0 1-2-1.6L5.2 4.8H3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9" cy="20" r="1.2" fill="currentColor" />
      <circle cx="17" cy="20" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function IconSun() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon icon-sun">
      <circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4 18 18M18 6l-1.6 1.6M7.6 16.4 6 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function IconMoon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon icon-moon">
      <path
        d="M15.5 3.8A8.2 8.2 0 1 0 20.2 14 6.4 6.4 0 0 1 15.5 3.8Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconClose() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">
      <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconSearch() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">
      <circle cx="11" cy="11" r="6" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M16 16.5 20 20.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconMenu() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">
      <path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconWhatsApp({ className }: { className?: string } = {}) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className ?? "icon"}>
      <path
        d="M12 4.2a7.3 7.3 0 0 0-6.3 10.9L4.4 19.6l4.6-1.2A7.3 7.3 0 1 0 12 4.2Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M9.2 10.2c.2 1.4 1.5 2.8 2.9 3.3l.8-.8c.2-.2.5-.2.7 0l1.2.8c.2.2.2.5 0 .7-.6.6-1.5.8-2.3.6-2-.6-3.8-2.3-4.6-4.2-.2-.8 0-1.6.6-2.1.2-.2.5-.2.7 0l.8 1.1c.1.2.1.5-.1.7l-.7.9Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function IconCheck() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 12.2 11 15l5-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconChevron() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon size-3.5">
      <path
        d="M6 9l6 6 6-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconUser() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">
      <circle cx="12" cy="8" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M5 19.2c0-3.2 3-5.2 7-5.2s7 2 7 5.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function IconBag() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">
      <path
        d="M7 8V7a5 5 0 0 1 10 0v1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M6 8h12l-.8 11.2a2 2 0 0 1-2 1.8H8.8a2 2 0 0 1-2-1.8L6 8Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconHeart({ filled = false }: { filled?: boolean } = {}) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">
      <path
        d="M12 20s-7.2-4.35-9.2-8.2C1.4 9.2 2.2 6.2 4.8 5.2c1.7-.65 3.55-.1 4.7 1.2L12 9l2.5-2.6c1.15-1.3 3-1.85 4.7-1.2 2.6 1 3.4 4 2 6.6C19.2 15.65 12 20 12 20Z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function strokeProps(className?: string) {
  return {
    viewBox: "0 0 24 24",
    "aria-hidden": true as const,
    className: className ?? "icon",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.55,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
}

/** Flat solid sheet on a bed */
export function IconSolidSheet({ className }: { className?: string } = {}) {
  return (
    <svg {...strokeProps(className)}>
      <path d="M3.5 18.5h17" />
      <path d="M4.5 18.5V10.5h15v8" />
      <path d="M4.5 13.2h15" />
      <rect x="7" y="5.5" width="10" height="5" rx="1.2" />
    </svg>
  );
}

/** Ethnic sheet — bed with flower motif */
export function IconEthnicSheet({ className }: { className?: string } = {}) {
  return (
    <svg {...strokeProps(className)}>
      <path d="M3.5 18.5h17" />
      <path d="M4.5 18.5V11h15v7.5" />
      <rect x="7.2" y="5.8" width="9.6" height="5.2" rx="1.2" />
      <circle cx="12" cy="14.8" r="1.35" />
      <path d="M12 12.9v3.8M10.1 14.8h3.8" />
    </svg>
  );
}

/** Print sheet — bed with print dots */
export function IconPrintSheet({ className }: { className?: string } = {}) {
  return (
    <svg {...strokeProps(className)}>
      <path d="M3.5 18.5h17" />
      <path d="M4.5 18.5V10.8h15v7.7" />
      <rect x="7" y="5.5" width="10" height="5.3" rx="1.2" />
      <circle cx="8.2" cy="14" r="0.75" fill="currentColor" stroke="none" />
      <circle cx="12" cy="14" r="0.75" fill="currentColor" stroke="none" />
      <circle cx="15.8" cy="14" r="0.75" fill="currentColor" stroke="none" />
      <circle cx="10.1" cy="16.4" r="0.75" fill="currentColor" stroke="none" />
      <circle cx="13.9" cy="16.4" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Single dohar — folded narrow quilt */
export function IconSingleDohar({ className }: { className?: string } = {}) {
  return (
    <svg {...strokeProps(className)}>
      <rect x="7" y="4.2" width="10" height="15.6" rx="1.3" />
      <path d="M7 9h10M7 13.6h10" />
    </svg>
  );
}

/** Double dohar — wide quilt with center fold */
export function IconDoubleDohar({ className }: { className?: string } = {}) {
  return (
    <svg {...strokeProps(className)}>
      <rect x="3.8" y="5" width="16.4" height="14" rx="1.3" />
      <path d="M3.8 9.6h16.4M3.8 14h16.4M12 5v14" />
    </svg>
  );
}

/** Bedspread — draped day cover */
export function IconBedspread({ className }: { className?: string } = {}) {
  return (
    <svg {...strokeProps(className)}>
      <path d="M4 9.2h16v9.3H4z" />
      <path d="M4 9.2C6.4 6.6 9 5.2 12 5.2s5.6 1.4 8 4" />
      <path d="M4 13h16" />
    </svg>
  );
}

/** Pillow pair */
export function IconPillow({ className }: { className?: string } = {}) {
  return (
    <svg {...strokeProps(className)}>
      <rect x="3.2" y="8.2" width="8.2" height="7.6" rx="2.2" />
      <rect x="12.6" y="8.2" width="8.2" height="7.6" rx="2.2" />
    </svg>
  );
}

/** Cushion — square cover */
export function IconCushion({ className }: { className?: string } = {}) {
  return (
    <svg {...strokeProps(className)}>
      <rect x="5" y="5" width="14" height="14" rx="2" />
      <path d="M8.2 8.2h7.6v7.6H8.2z" />
    </svg>
  );
}

/** Comforter — lofted quilt */
export function IconComforter({ className }: { className?: string } = {}) {
  return (
    <svg {...strokeProps(className)}>
      <path d="M4.2 10c0-1 .7-1.9 1.7-2.1C6.8 5.8 9.1 4.5 12 4.5s5.2 1.3 6.1 3.4c1 .2 1.7 1.1 1.7 2.1v7.4c0 1-.8 1.8-1.8 1.8H6c-1 0-1.8-.8-1.8-1.8Z" />
      <path d="M4.2 12.8h15.6M12 7v12.2" />
    </svg>
  );
}

export function IconArrowRight({ className }: { className?: string } = {}) {
  return (
    <svg {...strokeProps(className)}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function IconInstagram({ className }: { className?: string } = {}) {
  return (
    <svg {...strokeProps(className)}>
      <rect x="4" y="4" width="16" height="16" rx="4.5" />
      <circle cx="12" cy="12" r="3.6" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconFacebook({ className }: { className?: string } = {}) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className ?? "icon"}>
      <path
        fill="currentColor"
        d="M14.5 8.5H16V5.8h-1.8c-2.2 0-3.7 1.4-3.7 3.7V11H8.8v2.7h1.7V19h2.8v-5.3h2.1l.4-2.7h-2.5V9.8c0-.8.3-1.3 1.2-1.3Z"
      />
    </svg>
  );
}
