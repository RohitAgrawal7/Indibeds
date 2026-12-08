import { useId } from "react";
import { mix, threadColor } from "@/lib/color";
import type { PatternId } from "@/lib/types";

function ClothDefs({
  uid,
  color,
  pattern,
}: {
  uid: string;
  color: string;
  pattern: PatternId;
}) {
  const dark = threadColor(color);
  const light = mix(color, "#fffaf4", 0.48);
  return (
    <defs>
      <linearGradient id={`${uid}g`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor={light} />
        <stop offset="38%" stopColor={color} />
        <stop offset="50%" stopColor={mix(color, "#fff", 0.7)} />
        <stop offset="62%" stopColor={color} />
        <stop offset="100%" stopColor={mix(color, "#1a120e", 0.2)} />
      </linearGradient>
      <pattern id={`${uid}p`} width="36" height="36" patternUnits="userSpaceOnUse">
        <rect width="36" height="36" fill={color} />
        {pattern === "weave" && (
          <path
            d="M0 12H36M0 24H36M12 0V36M24 0V36"
            stroke={dark}
            strokeWidth="0.7"
            opacity="0.55"
          />
        )}
        {pattern === "linen" && (
          <g stroke={dark} strokeWidth="1" opacity="0.38">
            <path d="M0 36L36 0M-8 8L8 -8M26 46L46 26" />
            <path d="M0 0L36 36" stroke={light} />
          </g>
        )}
        {pattern === "flannel" && (
          <g fill={dark} opacity="0.28">
            <circle cx="8" cy="10" r="6" />
            <circle cx="24" cy="22" r="8" />
            <circle cx="14" cy="30" r="4" />
            <circle cx="30" cy="6" r="3" />
          </g>
        )}
        {pattern === "stars" && (
          <g fill={light}>
            <polygon points="8,2 9.6,6.2 14,6.5 10.5,9.2 11.6,13.6 8,11.1 4.4,13.6 5.5,9.2 2,6.5 6.4,6.2" />
            <polygon points="26,16 27.2,19.2 30.6,19.4 27.8,21.6 28.8,24.8 26,23 23.2,24.8 24.2,21.6 21.4,19.4 24.8,19.2" />
          </g>
        )}
        {pattern === "stripe" && (
          <rect x="0" y="0" width="10" height="36" fill={dark} opacity="0.28" />
        )}
        {pattern === "floral" && (
          <g fill={dark} opacity="0.55">
            <circle cx="10" cy="6.2" r="2.5" />
            <circle cx="13.8" cy="10" r="2.5" />
            <circle cx="10" cy="13.8" r="2.5" />
            <circle cx="6.2" cy="10" r="2.5" />
            <circle cx="10" cy="10" r="1.7" fill={light} />
            <circle cx="27" cy="24" r="1.7" />
            <circle cx="29.6" cy="26.6" r="1.7" />
            <circle cx="27" cy="29.2" r="1.7" />
            <circle cx="24.4" cy="26.6" r="1.7" />
            <circle cx="27" cy="26.6" r="1.2" fill={light} />
          </g>
        )}
        {pattern === "ikat" && (
          <g fill={dark} opacity="0.38">
            <ellipse cx="10" cy="12" rx="8" ry="3.5" transform="rotate(40 10 12)" />
            <ellipse cx="27" cy="27" rx="8" ry="3.5" transform="rotate(40 27 27)" />
          </g>
        )}
        {pattern === "check" && (
          <>
            <rect width="18" height="18" fill={dark} opacity="0.2" />
            <rect x="18" y="18" width="18" height="18" fill={dark} opacity="0.2" />
          </>
        )}
        {pattern === "dots" && (
          <g fill={dark} opacity="0.45">
            <circle cx="8" cy="8" r="2.6" />
            <circle cx="26" cy="22" r="2.6" />
            <circle cx="15" cy="28" r="1.7" />
          </g>
        )}
        {pattern === "paisley" && (
          <path
            d="M14 4c7 2 9 9 4 16c-4 5-10 5-12 1c5-2 8-7 5-12c-2-3-1-6 3-5z"
            fill={light}
            opacity="0.85"
          />
        )}
        {pattern === "smooth" && (
          <g fill={light} opacity="0.45">
            <circle cx="7" cy="9" r="0.7" />
            <circle cx="20" cy="16" r="0.7" />
            <circle cx="30" cy="8" r="0.6" />
            <circle cx="14" cy="28" r="0.6" />
          </g>
        )}
      </pattern>
    </defs>
  );
}

export function clothFill(uid: string, pattern: PatternId) {
  return pattern === "sheen" ? `url(#${uid}g)` : `url(#${uid}p)`;
}

export function ClothStudy({
  color,
  pattern,
  label,
}: {
  color: string;
  pattern: PatternId;
  label?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const fill = clothFill(uid, pattern);
  const edge = mix(color, "#fffaf4", 0.35);
  const shadow = mix(color, "#1a120e", 0.25);
  return (
    <svg
      className="cloth-study"
      viewBox="0 0 400 500"
      role={label ? "img" : undefined}
      aria-hidden={label ? undefined : true}
      aria-label={label}
    >
      <ClothDefs uid={uid} color={color} pattern={pattern} />
      <rect width="400" height="500" fill="#efe4d4" />
      <rect y="340" width="400" height="160" fill="#e4d3be" />
      <ellipse cx="200" cy="430" rx="130" ry="16" fill="#000" opacity="0.08" />
      <rect x="54" y="168" width="292" height="230" rx="18" fill={shadow} />
      <rect x="70" y="132" width="260" height="200" rx="16" fill={fill} />
      <path d="M70 250h260" stroke={edge} strokeWidth="14" opacity="0.28" />
      <rect x="92" y="78" width="96" height="78" rx="16" fill={fill} stroke={edge} strokeWidth="5" />
      <rect x="212" y="78" width="96" height="78" rx="16" fill={fill} stroke={edge} strokeWidth="5" />
      <path d="M108 104h64M228 104h64" stroke={edge} strokeWidth="1.4" opacity="0.8" />
    </svg>
  );
}

function Rose({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="none" stroke="#e0c48a" strokeWidth="1.6" strokeLinecap="round">
      <path d="M0 18 C0 10 6 6 8 -2" />
      <path d="M0 16 C6 14 10 16 12 12" />
      <path d="M-1 8 C-8 6 -10 12 -6 16" />
      <circle cx="0" cy="2" r="3.2" />
      <path d="M0 2c5-6 12-5 14 0c-5 1-8 4-8 8" />
      <path d="M0 2c-6-4-10 0-8 5c4 0 6-2 8-5" />
    </g>
  );
}

export function BedScene({
  color,
  pattern,
  fabricLabel,
}: {
  color: string;
  pattern: PatternId;
  fabricLabel: string;
}) {
  const uid = useId().replace(/:/g, "");
  const fill = clothFill(uid, pattern);
  const edge = mix(color, "#fffaf4", 0.42);
  const fold = mix(color, "#1a120e", 0.18);
  return (
    <svg
      key={`${pattern}-${color}`}
      className="bed-svg"
      viewBox="0 0 840 600"
      role="img"
      aria-label={`A bed dressed in ${fabricLabel}`}
    >
      <ClothDefs uid={uid} color={color} pattern={pattern} />
      <rect width="840" height="600" fill="#eadcc8" />
      <rect y="430" width="840" height="170" fill="#dccfb8" />
      <rect y="430" width="840" height="8" fill="#cbb89a" opacity="0.7" />
      <rect x="58" y="48" width="138" height="176" rx="8" fill="#f7f1e6" stroke="#d9c7b0" />
      <path d="M127 48v176M58 136h138" stroke="#e4d3bc" strokeWidth="4" />
      <ellipse cx="190" cy="190" rx="170" ry="90" fill="#fff" opacity="0.18" />
      <rect x="118" y="468" width="604" height="78" rx="39" fill="#d2c0a4" />
      <ellipse cx="420" cy="530" rx="260" ry="18" fill="#000" opacity="0.12" />

      <rect x="168" y="148" width="504" height="250" rx="40" fill="#3b2a22" />
      <rect x="190" y="170" width="460" height="150" rx="26" fill="none" stroke="#d4b483" strokeWidth="1.5" opacity="0.85" />
      <Rose x={420} y={196} />

      <rect x="156" y="268" width="528" height="214" rx="22" fill={fill} />
      <rect x="156" y="392" width="528" height="100" rx="20" fill={fill} />
      <path d="M156 404c80 16 160 16 264 0s180-8 264 0" fill="none" stroke={edge} strokeWidth="8" opacity="0.35" />
      <path d="M156 392h528" stroke={fold} strokeWidth="6" opacity="0.35" />

      <rect x="198" y="236" width="196" height="124" rx="24" fill={fill} stroke={edge} strokeWidth="7" />
      <rect x="446" y="236" width="196" height="124" rx="24" fill={fill} stroke={edge} strokeWidth="7" />
      <path d="M224 286h144M472 286h144" stroke={edge} strokeWidth="1.6" opacity="0.85" />

      <rect x="150" y="468" width="540" height="26" rx="8" fill="#4a3428" />
      <rect x="176" y="488" width="18" height="42" rx="3" fill="#3a291f" />
      <rect x="646" y="488" width="18" height="42" rx="3" fill="#3a291f" />

      <g transform="translate(78 360)">
        <rect x="18" y="78" width="54" height="10" rx="2" fill="#4a3428" />
        <rect x="42" y="36" width="6" height="42" fill="#6b5344" />
        <path d="M20 40h50l-8 22H28z" fill="#f4ead8" stroke="#d4b483" />
      </g>
    </svg>
  );
}
