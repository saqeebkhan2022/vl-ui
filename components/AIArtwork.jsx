const palettes = [
  { accent: "#D6B268", secondary: "#62D5D0", glow: "#3774B8" },
  { accent: "#6BD4CC", secondary: "#D6B268", glow: "#28769A" },
  { accent: "#83A9F2", secondary: "#70DCCB", glow: "#5558B5" },
  { accent: "#C1A0F4", secondary: "#74D8E0", glow: "#644EAA" },
  { accent: "#E9A978", secondary: "#83D7CF", glow: "#A65D70" },
];

function hash(value) {
  let result = 0;
  for (const character of value) {
    result = (result * 31 + character.charCodeAt(0)) >>> 0;
  }
  return result;
}

export default function AIArtwork({
  variant,
  title,
  className = "",
  labels = {},
}) {
  const seed = hash(variant || title || "victory-line");
  const palette = palettes[seed % palettes.length];
  const bars = Array.from({ length: 8 }, (_, index) =>
    28 + ((seed >>> (index % 16)) + index * 19) % 82
  );
  const points = bars
    .map((height, index) => `${111 + index * 35},${305 - height}`)
    .join(" ");
  const label = (title || variant || "Market intelligence")
    .replace(/[-_]/g, " ")
    .slice(0, 27)
    .toUpperCase();
  const motif = seed % 4;

  return (
    <svg
      className={`ai-page-artwork ${className}`.trim()}
      viewBox="0 0 640 460"
      width="640"
      height="460"
      role="img"
      aria-label={`${labels["art.description"] || "AI-inspired financial illustration with no people"}: ${title || variant}`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
    >
      <defs>
        <linearGradient id={`bg-${seed}`} x1="30" y1="25" x2="610" y2="430">
          <stop stopColor="#1B2A50" />
          <stop offset="1" stopColor="#090E24" />
        </linearGradient>
        <linearGradient id={`line-${seed}`} x1="110" y1="300" x2="390" y2="200">
          <stop stopColor={palette.accent} />
          <stop offset="1" stopColor={palette.secondary} />
        </linearGradient>
        <radialGradient id={`glow-${seed}`} cx="0" cy="0" r="1" gradientTransform="translate(486 120) rotate(130) scale(310 300)">
          <stop stopColor={palette.glow} stopOpacity=".46" />
          <stop offset="1" stopColor={palette.glow} stopOpacity="0" />
        </radialGradient>
        <filter id={`shadow-${seed}`} x="18" y="24" width="604" height="424" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="13" />
        </filter>
      </defs>
      <rect width="640" height="460" rx="26" fill={`url(#bg-${seed})`} />
      <rect width="640" height="460" rx="26" fill={`url(#glow-${seed})`} />
      <path d="M0 370C135 320 210 434 360 385C476 347 542 295 640 313V460H0V370Z" fill="#121D3B" fillOpacity=".8" />
      <path d="M40 95H600M40 145H600M40 195H600M40 245H600M40 295H600M40 345H600M40 395H600" stroke="#A8B9D7" strokeOpacity=".06" />
      <path d="M80 55V410M160 55V410M240 55V410M320 55V410M400 55V410M480 55V410M560 55V410" stroke="#A8B9D7" strokeOpacity=".045" />
      <rect x="38" y="40" width="564" height="380" rx="20" fill="#101A35" fillOpacity=".76" stroke="#9BB5E8" strokeOpacity=".2" />
      <text x="66" y="76" fill="#AEBBD7" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="700" letterSpacing="2">{labels["art.intelligence"] || "AI FINANCIAL INTELLIGENCE"}</text>
      <circle cx="570" cy="72" r="4" fill={palette.secondary} />
      <text x="66" y="112" fill="#F5F7FF" fontFamily="Arial, sans-serif" fontSize="20" fontWeight="700">{label}</text>
      <text x="66" y="134" fill="#8796B8" fontFamily="Arial, sans-serif" fontSize="11">{labels["art.subtext"] || "Insights shaped by connected market data"}</text>
      <rect x="445" y="96" width="128" height="28" rx="14" fill="#20375A" />
      <circle cx="461" cy="110" r="4" fill={palette.accent} />
      <text x="474" y="114" fill="#DCE5F8" fontFamily="Arial, sans-serif" fontSize="9">{labels["art.mode"] || "GENERATIVE VIEW"}</text>

      <rect x="66" y="158" width="354" height="220" rx="13" fill="#0B142C" fillOpacity=".82" stroke="#9BB5E8" strokeOpacity=".12" />
      <path d="M88 204H398M88 244H398M88 284H398M88 324H398M88 364H398" stroke="#A8B9D7" strokeOpacity=".12" />
      <path d="M88 180V365M168 180V365M248 180V365M328 180V365" stroke="#A8B9D7" strokeOpacity=".07" />
      {bars.map((height, index) => (
        <rect
          key={index}
          x={98 + index * 35}
          y={365 - height}
          width="16"
          height={height}
          rx="4"
          fill={index % 2 ? palette.secondary : palette.accent}
          fillOpacity=".58"
        />
      ))}
      <polyline
        points={points}
        stroke={`url(#line-${seed})`}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx={111 + (bars.length - 1) * 35}
        cy={305 - bars[bars.length - 1]}
        r="5"
        fill={palette.secondary}
        stroke="#0B142C"
        strokeWidth="3"
      />

      <rect x="438" y="158" width="135" height="135" rx="16" fill="#172747" stroke="#8CB7E7" strokeOpacity=".24" />
      {motif === 0 && (
        <>
          <circle cx="505" cy="224" r="37" stroke={palette.accent} strokeOpacity=".65" strokeDasharray="3 7" />
          <circle cx="505" cy="224" r="24" fill="#10203B" stroke={palette.secondary} strokeOpacity=".75" />
          <path d="M486 225H495L501 212L509 236L516 221H525" stroke={palette.secondary} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="486" cy="225" r="4" fill={palette.accent} />
          <circle cx="525" cy="221" r="4" fill={palette.accent} />
        </>
      )}
      {motif === 1 && (
        <>
          <path d="M468 247L485 218L505 232L529 190L549 205" stroke={palette.secondary} strokeWidth="2" />
          <circle cx="468" cy="247" r="6" fill={palette.accent} />
          <circle cx="485" cy="218" r="6" fill={palette.secondary} />
          <circle cx="505" cy="232" r="7" fill={palette.accent} />
          <circle cx="529" cy="190" r="6" fill={palette.secondary} />
          <circle cx="549" cy="205" r="6" fill={palette.accent} />
          <circle cx="505" cy="224" r="45" stroke="#8CB7E7" strokeOpacity=".2" />
        </>
      )}
      {motif === 2 && (
        <>
          <rect x="464" y="190" width="81" height="59" rx="8" fill="#10203B" stroke={palette.secondary} strokeOpacity=".55" />
          <path d="M477 234L489 220L500 225L512 207L529 215" stroke={palette.accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M478 202H504M478 210H493" stroke="#8796B8" strokeOpacity=".6" strokeWidth="2" strokeLinecap="round" />
          <circle cx="536" cy="199" r="4" fill={palette.secondary} />
        </>
      )}
      {motif === 3 && (
        <>
          <path d="M505 185L542 207V247L505 269L468 247V207L505 185Z" stroke={palette.accent} strokeOpacity=".7" strokeWidth="2" />
          <path d="M505 197L531 213V241L505 257L479 241V213L505 197Z" fill="#10203B" stroke={palette.secondary} strokeOpacity=".65" />
          <path d="M490 226H499L505 214L512 237L520 222" stroke={palette.secondary} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      <text x="505" y="275" textAnchor="middle" fill="#C5D0E8" fontFamily="Arial, sans-serif" fontSize="8" fontWeight="700" letterSpacing="1.2">{labels["art.signal"] || "AI SIGNAL"}</text>

      <rect x="438" y="309" width="135" height="69" rx="12" fill="#172747" stroke="#8CB7E7" strokeOpacity=".16" />
      <text x="456" y="332" fill="#8293B4" fontFamily="Arial, sans-serif" fontSize="8" fontWeight="700" letterSpacing="1">{labels["art.confidence"] || "MODEL CONFIDENCE"}</text>
      <text x="456" y="358" fill="#F4F7FF" fontFamily="Arial, sans-serif" fontSize="19" fontWeight="700">{68 + (seed % 29)}%</text>
      <path d="M518 360L528 350L537 354L548 340L557 344" stroke={palette.secondary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="66" y="390" width="507" height="8" rx="4" fill="#293A5C" />
      <rect x="66" y="390" width={176 + (seed % 250)} height="8" rx="4" fill={palette.accent} />
    </svg>
  );
}
