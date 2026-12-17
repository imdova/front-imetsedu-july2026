/* eslint-disable @next/next/no-img-element -- local preview of the chosen photo + a static logo */

/** Live graduation-card preview shown beside the join form (artwork is fixed English; 1080×1350). */

const GOLD = "#EDAE5A";
const SOFT = "#6F6CF5";
const WHITE = "#FFFFFF";

/** [x, y, rotation, half-height, colour] — the scattered diamonds of the design. */
const SPARKS: [number, number, number, number, string][] = [
  [212, 691, -41, 9.0, GOLD], [1023, 877, 12, 8.9, GOLD], [885, 103, 10, 4.9, GOLD], [107, 353, -21, 9.9, SOFT],
  [901, 21, -3, 6.1, GOLD], [96, 845, -16, 10.1, WHITE], [31, 629, -31, 8.0, SOFT], [1050, 21, -20, 10.7, SOFT],
  [1049, 299, -17, 6.4, SOFT], [273, 808, -37, 7.2, SOFT], [161, 526, 41, 9.0, WHITE], [769, 110, 15, 6.2, SOFT],
  [1005, 793, 41, 11.1, SOFT], [98, 735, 29, 9.8, GOLD], [32, 414, 2, 9.4, GOLD], [228, 301, -29, 6.2, WHITE],
  [1042, 150, -29, 10.7, GOLD], [1036, 723, -24, 10.1, WHITE], [545, 69, 27, 7.0, SOFT], [649, 56, 42, 11.4, SOFT],
  [140, 246, 43, 5.7, WHITE], [93, 468, 39, 7.9, GOLD], [72, 566, -14, 5.5, GOLD], [218, 385, 0, 6.3, GOLD],
  [211, 876, 38, 8.7, SOFT], [53, 256, -19, 11.5, GOLD],
];

const RINGS = [
  "640,69 1041,301 1041,763 640,995 239,763 239,301",
  "640,-45 1139,244 1139,820 640,1109 141,820 141,244",
  "640,-173 1250,180 1250,884 640,1237 30,884 30,180",
  "640,-315 1374,108 1374,956 640,1379 -94,956 -94,108",
];

const MONT = "var(--font-montserrat), var(--font-arabic), sans-serif";
const JAKARTA = "var(--font-heading), var(--font-arabic), sans-serif";

export function GraduateJoinCard({
  first, last, photo, cohortLabel, programLine1, programLine2, alt, photoAlt,
}: {
  first: string;
  last: string;
  photo: string;
  cohortLabel: string;
  programLine1: string;
  programLine2: string;
  alt: string;
  photoAlt: string;
}) {
  const len = Math.max(first.length, last.length, 1);
  const nameSize = Math.min(112, Math.round(1340 / len));
  return (
    <div dir="ltr" className="relative aspect-[1080/1350] w-full overflow-hidden rounded-[14px] bg-[#1411BA]">
      <svg viewBox="0 0 1080 1350" className="absolute inset-0 size-full" role="img" aria-label={alt}>
        {RINGS.map((p) => <polygon key={p} points={p} fill="none" stroke="#3532D6" strokeWidth={2} />)}
        <polygon points="0,846 640,936 1080,874 1080,1350 0,1350" fill="#0C0A7A" />
        {SPARKS.map(([x, y, r, h, c]) => (
          <path key={`${x}-${y}`} d={`M0 ${-h} L${(h * 1.732).toFixed(1)} 0 L0 ${h} L${(-h * 1.732).toFixed(1)} 0Z`} transform={`translate(${x} ${y}) rotate(${r})`} fill={c} />
        ))}
        <polyline points="332,436 332,710 640,888 948,710 948,436" fill="none" stroke="#FFFFFF" strokeWidth={36} strokeLinejoin="round" />
        <polyline points="295,375 640,176 985,375" fill="none" stroke={GOLD} strokeWidth={41} strokeLinejoin="round" />
        <line x1={989} y1={375} x2={989} y2={525} stroke={GOLD} strokeWidth={10} />
        <rect x={977} y={511} width={24} height={96} rx={12} fill={GOLD} />
        {!photo && (
          <svg x={373} y={224} width={533} height={616} viewBox="0 0 520 600">
            <g style={{ clipPath: "path('M260 0 L520 150 L520 450 L260 600 L0 450 L0 150Z')" }}>
              <rect width={520} height={600} fill="#C9CCFF" />
              <path d="M30 600 C36 478 130 448 206 424 L314 424 C390 448 484 478 490 600Z" fill="#0C0A7A" />
              <path d="M160 280 C156 170 364 170 360 280 C364 360 350 400 372 452 C340 500 180 500 148 452 C170 400 156 360 160 280Z" fill="#F4F5FF" />
              <path d="M190 400 C230 440 300 440 352 404 C350 430 356 440 372 452 C330 492 220 470 190 400Z" fill="#000000" opacity={0.1} />
              <ellipse cx={260} cy={298} rx={68} ry={84} fill="#E8BC98" />
              <path d="M172 600 L196 462 L232 478 L222 600Z M348 600 L324 462 L288 478 L298 600Z" fill={GOLD} />
              <path d="M176 196 L344 196 L346 250 C300 232 220 232 174 250Z" fill="#08075A" />
              <path d="M260 106 L440 176 L260 246 L80 176Z" fill="#1411BA" />
              <path d="M260 106 L440 176 L260 246 L80 176Z" fill="none" stroke="#08075A" strokeWidth={3} />
              <path d="M260 176 L404 190 V278" fill="none" stroke={GOLD} strokeWidth={6} />
              <path d="M394 276 H414 L418 330 H390Z" fill={GOLD} />
            </g>
          </svg>
        )}
        <text x={64} y={952} fontFamily={JAKARTA} fontWeight={600} fontSize={36} fill={GOLD}>Officially graduated</text>
        <text x={60} y={1062} fontFamily={MONT} fontWeight={800} letterSpacing={-3} fontSize={nameSize} fill="#FFFFFF">{first}</text>
        <text x={60} y={1170} fontFamily={MONT} fontWeight={800} letterSpacing={-3} fontSize={nameSize} fill="#FFFFFF">{last}</text>
        <g fontFamily={JAKARTA} fontWeight={500} fontSize={32} fill="#E4E6FF">
          <text x={64} y={1240}>{programLine1}</text>
          <text x={64} y={1283}>{programLine2}</text>
        </g>
        <g fontFamily={JAKARTA} fontWeight={600} fontSize={28} textAnchor="end">
          <text x={1016} y={1240} fill="#FFFFFF">{cohortLabel}</text>
          <text x={1016} y={1283} fill={GOLD}>imetsedu.com</text>
        </g>
      </svg>
      {photo && (
        <img
          src={photo} alt={photoAlt}
          className="absolute object-cover [clip-path:polygon(50%_0%,100%_25%,100%_75%,50%_100%,0%_75%,0%_25%)]"
          style={{ left: "34.57%", top: "16.6%", width: "49.38%", height: "45.62%" }}
        />
      )}
      <img src="/logo-white.svg" alt="" className="absolute h-auto" style={{ left: "5.9%", top: "4.7%", width: "29%" }} />
    </div>
  );
}
