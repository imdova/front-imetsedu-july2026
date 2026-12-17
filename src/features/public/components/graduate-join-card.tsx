/* eslint-disable @next/next/no-img-element -- local preview of the chosen photo + static artwork */

/**
 * Live graduation-card preview shown beside the join form.
 * Artwork is fixed English, 1080×1227: blue gradient, campus photo, hexagon photo frame with laurels,
 * "Graduate" ribbon, name (with title), speciality, country, programme and cohort/year strip.
 */

const GOLD = "#EDAE5A";
const MONT = "var(--font-montserrat), var(--font-arabic), sans-serif";
const JAKARTA = "var(--font-heading), var(--font-arabic), sans-serif";

const CX = 540;
const CY = 404;
const LEAF_R = 255;

/** Leaves of one laurel branch (left side); the right branch is this mirrored. */
const LEAVES = Array.from({ length: 11 }, (_, i) => 215 - i * 10.5).flatMap((deg) => {
  const rad = (deg * Math.PI) / 180;
  const at = (r: number) => [CX + r * Math.cos(rad), CY + r * Math.sin(rad)] as const;
  const [ox, oy] = at(LEAF_R + 12);
  const [ix, iy] = at(LEAF_R - 12);
  return [
    { x: ox, y: oy, rot: deg + 90 - 32 },
    { x: ix, y: iy, rot: deg + 90 + 32 },
  ];
});

/** Hexagon (pointy-top) points for half-height `h`, centred on the frame. */
const hex = (h: number) => {
  const w = h * 0.866;
  return [[CX, CY - h], [CX + w, CY - h / 2], [CX + w, CY + h / 2], [CX, CY + h], [CX - w, CY + h / 2], [CX - w, CY - h / 2]]
    .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
};

function Icon({ x, y, size, children }: { x: number; y: number; size: number; children: React.ReactNode }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 24})`} fill="none" stroke={GOLD} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </g>
  );
}

export function GraduateJoinCard({
  name, speciality, country, photo, cohortLabel, programLine1, programLine2, year, alt, photoAlt,
}: {
  /** Full display name including the title (e.g. "Dr. Marwa Ismail"). */
  name: string;
  speciality: string;
  country: string;
  photo: string;
  cohortLabel: string;
  programLine1: string;
  programLine2: string;
  year: string;
  alt: string;
  photoAlt: string;
}) {
  const nameSize = Math.max(44, Math.min(96, Math.round(920 / (Math.max(name.length, 1) * 0.62))));
  return (
    <div dir="ltr" className="relative aspect-[1080/1227] w-full overflow-hidden rounded-[18px] bg-[#1411BA] shadow-[0_18px_40px_-18px_rgba(20,17,186,0.55)]">
      <svg viewBox="0 0 1080 1227" className="absolute inset-0 size-full" role="img" aria-label={alt}>
        <defs>
          <linearGradient id="gjc-bg" x1="0" y1="0" x2="0.6" y2="1">
            <stop offset="0" stopColor="#0F1C95" /><stop offset="0.5" stopColor="#1411BA" /><stop offset="1" stopColor="#090C63" />
          </linearGradient>
          <linearGradient id="gjc-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F8D98A" /><stop offset="0.5" stopColor={GOLD} /><stop offset="1" stopColor="#B9801F" />
          </linearGradient>
          <linearGradient id="gjc-fadeX" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.45" stopColor="#fff" stopOpacity="0.7" /><stop offset="1" stopColor="#fff" />
          </linearGradient>
          <linearGradient id="gjc-fadeY" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" /><stop offset="0.6" stopColor="#fff" stopOpacity="0.85" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id="gjc-mx"><rect x="430" y="0" width="650" height="640" fill="url(#gjc-fadeX)" /></mask>
          <mask id="gjc-my"><rect x="430" y="0" width="650" height="640" fill="url(#gjc-fadeY)" /></mask>
        </defs>

        <rect width="1080" height="1227" fill="url(#gjc-bg)" />
        <path d="M0 150 C 300 260 620 90 1080 280 L1080 0 L0 0Z" fill="#fff" opacity="0.05" />
        <path d="M0 560 C 260 470 520 700 1080 520 L1080 760 C 600 880 300 700 0 800Z" fill="#fff" opacity="0.04" />

        {/* campus photo, faded into the blue */}
        <g mask="url(#gjc-my)">
          <g mask="url(#gjc-mx)">
            <image href="/campus/imets-building.webp" x="430" y="0" width="650" height="640" preserveAspectRatio="xMinYMin slice" />
            <rect x="430" y="0" width="650" height="640" fill="#1411BA" opacity="0.28" />
          </g>
        </g>

        {/* gold swooshes */}
        <path d="M0 705 C 150 650 300 610 450 650 L450 668 C 310 634 160 676 0 748Z" fill="url(#gjc-gold)" />
        <path d="M1080 480 C 930 548 800 590 640 640 L650 664 C 800 618 940 585 1080 530Z" fill="url(#gjc-gold)" />
        <path d="M1080 1040 C 930 1140 720 1170 480 1227 L1080 1227Z" fill="url(#gjc-gold)" opacity="0.95" />
        <path d="M1080 1100 C 940 1180 780 1200 640 1227 L1080 1227Z" fill="#0A0E6B" opacity="0.55" />

        {/* laurels */}
        {[false, true].map((mirror) => (
          <g key={String(mirror)} transform={mirror ? "translate(1080 0) scale(-1 1)" : undefined} fill="url(#gjc-gold)">
            {LEAVES.map((l, i) => (
              <ellipse key={i} cx={0} cy={0} rx={30} ry={10} transform={`translate(${l.x.toFixed(1)} ${l.y.toFixed(1)}) rotate(${l.rot.toFixed(1)})`} />
            ))}
          </g>
        ))}

        {/* hexagon frame */}
        <polygon points={hex(231)} fill="url(#gjc-gold)" />
        <polygon points={hex(217)} fill="#EEF0FF" />
        {!photo && (
          <svg x={362.5} y={199} width={355} height={410} viewBox="0 0 520 600">
            <g style={{ clipPath: "path('M260 0 L520 150 L520 450 L260 600 L0 450 L0 150Z')" }}>
              <rect width={520} height={600} fill="#EEF0FF" />
              <path d="M30 600 C36 478 130 448 206 424 L314 424 C390 448 484 478 490 600Z" fill="#B7BFDD" />
              <path d="M200 440 L260 520 L320 440 L296 424 L224 424Z" fill="#F4F5FF" />
              <path d="M160 280 C156 170 364 170 360 280 C364 360 350 400 372 452 C340 500 180 500 148 452 C170 400 156 360 160 280Z" fill="#9CA5C8" />
              <path d="M176 196 L344 196 L346 250 C300 232 220 232 174 250Z" fill="#0A0E6B" />
              <path d="M260 90 L440 170 L260 250 L80 170Z" fill="#1A2380" />
              <path d="M260 176 L404 190 V278" fill="none" stroke={GOLD} strokeWidth={6} />
              <path d="M394 276 H414 L418 330 H390Z" fill={GOLD} />
            </g>
          </svg>
        )}

        {/* name, speciality, country */}
        <text x={80} y={800} fontFamily={MONT} fontWeight={800} letterSpacing={-2} fontSize={nameSize} fill="#FFFFFF">{name}</text>
        <text x={80} y={858} fontFamily={JAKARTA} fontWeight={500} fontSize={38} fill="#E4E6FF" opacity={speciality ? 1 : 0.45}>{speciality || "Speciality"}</text>
        <Icon x={80} y={873} size={38}>
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" />
        </Icon>
        <text x={132} y={906} fontFamily={JAKARTA} fontWeight={600} fontSize={34} fill="#FFFFFF" opacity={country ? 1 : 0.45}>{country || "Country"}</text>
        <line x1={80} y1={952} x2={1000} y2={952} stroke={GOLD} strokeWidth={2} opacity={0.9} />

        {/* programme */}
        <Icon x={84} y={984} size={60}>
          <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" /><circle cx="12" cy="8" r="6" />
        </Icon>
        <text x={170} y={1022} fontFamily={JAKARTA} fontWeight={600} fontSize={36} fill="#FFFFFF">{programLine1}</text>
        <text x={170} y={1068} fontFamily={JAKARTA} fontWeight={600} fontSize={36} fill="#FFFFFF">{programLine2}</text>

        {/* cohort / year strip */}
        <rect x={0} y={1112} width={1080} height={115} fill="#0A0F6E" opacity={0.55} />
        <line x1={0} y1={1112} x2={1080} y2={1112} stroke="#3A45C8" strokeWidth={2} />
        <line x1={540} y1={1138} x2={540} y2={1200} stroke="#3A45C8" strokeWidth={2} />
        <Icon x={84} y={1144} size={48}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </Icon>
        <text x={148} y={1180} fontFamily={JAKARTA} fontWeight={600} fontSize={34} fill="#FFFFFF">{cohortLabel}</text>
        <Icon x={590} y={1144} size={48}>
          <path d="M8 2v4" /><path d="M16 2v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" />
        </Icon>
        <text x={654} y={1180} fontFamily={JAKARTA} fontWeight={600} fontSize={34} fill="#FFFFFF">{year}</text>
      </svg>
      {photo && (
        <img
          src={photo} alt={photoAlt}
          className="absolute object-cover [clip-path:polygon(50%_0%,100%_25%,100%_75%,50%_100%,0%_75%,0%_25%)]"
          style={{ left: "33.56%", top: "16.22%", width: "32.88%", height: "33.41%" }}
        />
      )}
      <svg viewBox="0 0 1080 1227" className="pointer-events-none absolute inset-0 size-full" aria-hidden="true">
        <defs>
          <linearGradient id="gjc-gold2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F8D98A" /><stop offset="0.5" stopColor={GOLD} /><stop offset="1" stopColor="#B9801F" />
          </linearGradient>
        </defs>
        {/* ribbon */}
        <path d="M322 612 L376 598 L376 668 L322 684 L346 648Z" fill="#B9801F" />
        <path d="M758 612 L704 598 L704 668 L758 684 L734 648Z" fill="#B9801F" />
        <path d="M368 592 Q540 630 712 592 L712 660 Q540 698 368 660Z" fill="url(#gjc-gold2)" />
        <text x={540} y={654} textAnchor="middle" fontFamily={MONT} fontWeight={800} fontSize={44} fill="#0A0E6B">Graduate</text>

      </svg>
      <img src="/logo-white.svg" alt="" className="absolute h-auto" style={{ left: "6%", top: "4.5%", width: "32%" }} />
    </div>
  );
}
