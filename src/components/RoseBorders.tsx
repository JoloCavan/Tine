import React from "react";

interface RoseProps {
  cx: number;
  cy: number;
  scale?: number;
  rotation?: number;
  idPrefix: string;
}

/**
 * Multi-layered botanical red rose with sculpted outer guard petals,
 * curled mid-petals, deep crimson crevices, satin edge highlights, and
 * a tightly spiraled velvet heart.
 */
function RealisticRose({
  cx,
  cy,
  scale = 1,
  rotation = 0,
  idPrefix,
}: RoseProps) {
  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${rotation}) scale(${scale})`}>
      {/* Soft ambient occlusion behind the bloom */}
      <circle cx="2" cy="6" r="64" fill="#2A0209" opacity="0.28" />

      {/* Outer guard petals (5 wide ruffled petals) */}
      <g>
        {/* Top-left guard petal */}
        <path
          d="M-6,-14 C-32,-68 -72,-54 -66,-16 C-62,6 -36,16 -8,10 Z"
          fill={`url(#${idPrefix}-petal-dark)`}
        />
        <path
          d="M-58,-44 C-40,-60 -18,-50 -8,-28"
          fill="none"
          stroke={`url(#${idPrefix}-rim)`}
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Top-right guard petal */}
        <path
          d="M6,-12 C28,-70 74,-52 66,-12 C62,10 34,18 6,12 Z"
          fill={`url(#${idPrefix}-petal-mid)`}
        />
        <path
          d="M12,-46 C36,-62 64,-44 64,-18"
          fill="none"
          stroke={`url(#${idPrefix}-rim)`}
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Lower-left guard petal */}
        <path
          d="M-12,-2 C-66,-10 -76,34 -42,56 C-18,70 4,56 8,24 Z"
          fill={`url(#${idPrefix}-petal-rich)`}
        />
        <path
          d="M-64,12 C-66,38 -42,60 -16,58"
          fill="none"
          stroke={`url(#${idPrefix}-rim)`}
          strokeWidth="1.7"
          strokeLinecap="round"
        />

        {/* Lower-right guard petal */}
        <path
          d="M10,0 C68,-6 76,36 42,58 C18,72 -4,54 -6,22 Z"
          fill={`url(#${idPrefix}-petal-dark)`}
        />
        <path
          d="M64,16 C64,42 38,62 12,58"
          fill="none"
          stroke={`url(#${idPrefix}-rim)`}
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Bottom broad cupped petal */}
        <path
          d="M-36,24 C-44,64 0,78 36,56 C52,44 44,12 16,6 C-6,2 -24,10 -36,24 Z"
          fill={`url(#${idPrefix}-petal-bright)`}
        />
        <path
          d="M-34,44 C-16,70 22,70 40,48"
          fill="none"
          stroke={`url(#${idPrefix}-rim)`}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {/* Deep occlusion ring under middle petals */}
      <circle cx="0" cy="2" r="38" fill="#32020B" opacity="0.45" />

      {/* Middle sculpted petals with folded edges and subtle veins */}
      <g>
        {/* Upper middle petal */}
        <path
          d="M-36,-14 C-42,-46 4,-58 34,-34 C46,-24 40,4 16,12 C-10,18 -32,6 -36,-14 Z"
          fill={`url(#${idPrefix}-petal-bright)`}
        />
        <path
          d="M-30,-28 C-10,-50 24,-46 36,-24"
          fill="none"
          stroke="#F7A1B1"
          strokeOpacity="0.45"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M-12,-20 Q0,-36 14,-28 M-4,-12 Q6,-28 22,-20"
          fill="none"
          stroke="#4A0412"
          strokeOpacity="0.22"
          strokeWidth="0.9"
        />

        {/* Mid-left cupped petal */}
        <path
          d="M-14,-24 C-52,-20 -54,24 -24,38 C-4,48 16,32 14,8 C12,-10 2,-22 -14,-24 Z"
          fill={`url(#${idPrefix}-petal-mid)`}
        />
        <path
          d="M-46,-2 C-48,22 -28,40 -6,40"
          fill="none"
          stroke="#F28599"
          strokeOpacity="0.38"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Mid-right folded petal */}
        <path
          d="M14,-26 C52,-18 54,24 24,40 C4,50 -14,32 -12,8 C-10,-10 0,-22 14,-26 Z"
          fill={`url(#${idPrefix}-petal-rich)`}
        />
        <path
          d="M46,-2 C48,22 26,42 6,42"
          fill="none"
          stroke="#F596A8"
          strokeOpacity="0.42"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Lower-front overlapping petal */}
        <path
          d="M-28,12 C-34,42 2,52 28,34 C40,24 34,-2 12,-8 C-8,-12 -22,-2 -28,12 Z"
          fill={`url(#${idPrefix}-petal-bright)`}
        />
        <path
          d="M-24,24 C-10,44 18,44 30,26"
          fill="none"
          stroke="#F8ABB9"
          strokeOpacity="0.5"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>

      {/* Inner shadow cup */}
      <ellipse cx="0" cy="0" rx="22" ry="20" fill="#2B0209" opacity="0.55" />

      {/* Inner cupped whorl (4 tight overlapping petals) */}
      <g>
        <path
          d="M-20,-6 C-24,-24 4,-32 20,-18 C28,-10 24,10 8,16 C-8,20 -18,10 -20,-6 Z"
          fill={`url(#${idPrefix}-petal-dark)`}
        />
        <path
          d="M-16,4 C-22,-14 -4,-26 12,-18 C24,-12 24,8 10,16 C-2,22 -14,14 -16,4 Z"
          fill={`url(#${idPrefix}-petal-rich)`}
        />
        <path
          d="M-14,-14 C-4,-24 14,-20 18,-6"
          fill="none"
          stroke="#F493A5"
          strokeOpacity="0.48"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M-14,8 C-14,22 8,24 18,10 C22,2 14,-10 2,-10 C-8,-10 -14,-2 -14,8 Z"
          fill={`url(#${idPrefix}-petal-bright)`}
        />
        <path
          d="M-10,14 C0,22 14,18 18,6"
          fill="none"
          stroke="#FBB8C4"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </g>

      {/* Velvety spiral center */}
      <g>
        <circle cx="0" cy="0" r="10.5" fill="#3D030F" />
        <path
          d="M-8,-1 C-10,-9 1,-13 8,-7 C13,-2 10,8 2,10 C-5,11 -9,5 -8,-1 Z"
          fill={`url(#${idPrefix}-petal-mid)`}
        />
        <path
          d="M-4,-3 C-2,-8 6,-7 7,-1 C8,5 1,8 -3,5 C-6,2 -5,-1 -4,-3 Z"
          fill={`url(#${idPrefix}-petal-bright)`}
        />
        <path
          d="M-2,-1 C-1,-5 4,-4 4,0 C4,3 -2,3 -2,-1 Z"
          fill="#4A0412"
        />
        <path
          d="M-6,-4 C-2,-9 6,-8 8,-2"
          fill="none"
          stroke="#FBC6CF"
          strokeOpacity="0.55"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </g>
    </g>
  );
}

/**
 * Detailed rosebud with flaring sepals and unfurling crimson petals.
 */
function RealisticRoseBud({
  cx,
  cy,
  scale = 1,
  rotation = 0,
  idPrefix,
}: RoseProps) {
  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${rotation}) scale(${scale})`}>
      {/* Receptacle base */}
      <path
        d="M-6,14 C-8,22 -4,28 0,30 C4,28 8,22 6,14 Z"
        fill="#2A4D2B"
      />
      {/* Back sepals */}
      <path
        d="M-4,16 C-18,6 -22,-12 -14,-24 C-10,-12 -8,2 -2,14 Z"
        fill="#234124"
      />
      <path
        d="M4,16 C18,6 22,-12 14,-24 C10,-12 8,2 2,14 Z"
        fill="#1E381F"
      />

      {/* Tightly furled crimson petals */}
      <path
        d="M0,-36 C16,-24 20,2 8,16 C3,20 -3,20 -8,16 C-20,2 -16,-24 0,-36 Z"
        fill={`url(#${idPrefix}-petal-dark)`}
      />
      <path
        d="M-4,-36 C10,-26 16,-4 8,14 C0,18 -8,14 -12,2 C-14,-12 -10,-26 -4,-36 Z"
        fill={`url(#${idPrefix}-petal-rich)`}
      />
      <path
        d="M2,-34 C12,-20 12,0 4,14 C-4,8 -6,-14 2,-34 Z"
        fill={`url(#${idPrefix}-petal-bright)`}
      />
      <path
        d="M0,-35 C-6,-22 -6,-4 0,10"
        fill="none"
        stroke="#F7A4B4"
        strokeOpacity="0.45"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Foreground curled sepal */}
      <path
        d="M0,18 C-4,4 -4,-8 2,-18 C4,-4 6,6 2,18 Z"
        fill="#3B693C"
      />
      <path
        d="M1,16 C0,4 0,-6 2,-15"
        fill="none"
        stroke="#7BB076"
        strokeOpacity="0.4"
        strokeWidth="0.9"
      />
    </g>
  );
}

interface SerratedLeafProps {
  cx: number;
  cy: number;
  scale?: number;
  rotation?: number;
  idPrefix: string;
}

/**
 * Single serrated rose leaflet split along its midrib for sunlit/shaded depth.
 */
function SerratedLeaflet({
  cx,
  cy,
  scale = 1,
  rotation = 0,
  idPrefix,
}: SerratedLeafProps) {
  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${rotation}) scale(${scale})`}>
      {/* Serrated leaf silhouette */}
      <path
        d="M0,0
           C-7,-5 -14,-11 -16,-18 L-20,-20 L-17,-25 L-21,-29 L-16,-34 L-19,-39 L-13,-43 L-15,-48 L-8,-52 L-9,-57
           L0,-64
           L9,-57 L8,-52 L15,-48 L13,-43 L19,-39 L16,-34 L21,-29 L17,-25 L20,-20 L16,-18
           C14,-11 7,-5 0,0 Z"
        fill={`url(#${idPrefix}-leaf-shade)`}
        stroke="#162A17"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      {/* Sunlit left half */}
      <path
        d="M0,0
           C-7,-5 -14,-11 -16,-18 L-20,-20 L-17,-25 L-21,-29 L-16,-34 L-19,-39 L-13,-43 L-15,-48 L-8,-52 L-9,-57
           L0,-64 Z"
        fill={`url(#${idPrefix}-leaf-light)`}
        opacity="0.88"
      />
      {/* Subtle bronze-crimson edge blush found on rose foliage */}
      <path
        d="M-15,-48 L-8,-52 L-9,-57 L0,-64 L9,-57 L8,-52 L15,-48"
        fill="none"
        stroke="#8C2A3B"
        strokeOpacity="0.45"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Midrib and lateral veins */}
      <path
        d="M0,2 L0,-60"
        stroke="#7BA975"
        strokeOpacity="0.55"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M0,-14 L-12,-22 M0,-24 L-14,-32 M0,-34 L-12,-42 M0,-44 L-8,-50
           M0,-18 L12,-26 M0,-28 L14,-36 M0,-38 L12,-46 M0,-48 L8,-53"
        fill="none"
        stroke="#6B9A66"
        strokeOpacity="0.42"
        strokeWidth="0.85"
        strokeLinecap="round"
      />
    </g>
  );
}

/**
 * Compound 3-leaflet rose spray attached via slender petioles.
 */
function CompoundLeafSpray({
  cx,
  cy,
  scale = 1,
  rotation = 0,
  idPrefix,
}: SerratedLeafProps) {
  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${rotation}) scale(${scale})`}>
      {/* Petiole branches */}
      <path
        d="M0,18 C0,6 0,-4 0,-12 M0,2 C-8,-2 -14,-6 -18,-10 M0,2 C8,-2 14,-6 18,-10"
        fill="none"
        stroke="#274729"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <SerratedLeaflet
        cx={-18}
        cy={-8}
        scale={0.72}
        rotation={-46}
        idPrefix={idPrefix}
      />
      <SerratedLeaflet
        cx={18}
        cy={-8}
        scale={0.72}
        rotation={46}
        idPrefix={idPrefix}
      />
      <SerratedLeaflet
        cx={0}
        cy={-12}
        scale={0.95}
        rotation={0}
        idPrefix={idPrefix}
      />
    </g>
  );
}

function RoseDefinitions({ side }: { side: string }) {
  const idPrefix = `botanical-${side}`;
  return (
    <defs>
      <radialGradient id={`${idPrefix}-petal-dark`} cx="45%" cy="40%" r="68%">
        <stop offset="0%" stopColor="#940E26" />
        <stop offset="58%" stopColor="#610718" />
        <stop offset="100%" stopColor="#3B030E" />
      </radialGradient>
      <radialGradient id={`${idPrefix}-petal-mid`} cx="38%" cy="34%" r="68%">
        <stop offset="0%" stopColor="#BD1E3B" />
        <stop offset="58%" stopColor="#860D23" />
        <stop offset="100%" stopColor="#520514" />
      </radialGradient>
      <radialGradient id={`${idPrefix}-petal-rich`} cx="36%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#D62C4B" />
        <stop offset="55%" stopColor="#A2142F" />
        <stop offset="100%" stopColor="#68081A" />
      </radialGradient>
      <radialGradient id={`${idPrefix}-petal-bright`} cx="34%" cy="28%" r="72%">
        <stop offset="0%" stopColor="#EA4E6B" />
        <stop offset="52%" stopColor="#C21F3E" />
        <stop offset="100%" stopColor="#7E0B20" />
      </radialGradient>
      <linearGradient id={`${idPrefix}-rim`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F9B4C1" stopOpacity="0.62" />
        <stop offset="100%" stopColor="#DE4B67" stopOpacity="0.18" />
      </linearGradient>
      <linearGradient
        id={`${idPrefix}-leaf-light`}
        x1="0%"
        y1="0%"
        x2="100%"
        y2="100%"
      >
        <stop offset="0%" stopColor="#588B4E" />
        <stop offset="60%" stopColor="#376134" />
        <stop offset="100%" stopColor="#244323" />
      </linearGradient>
      <linearGradient
        id={`${idPrefix}-leaf-shade`}
        x1="0%"
        y1="0%"
        x2="100%"
        y2="100%"
      >
        <stop offset="0%" stopColor="#355C32" />
        <stop offset="65%" stopColor="#213E21" />
        <stop offset="100%" stopColor="#142915" />
      </linearGradient>
      <linearGradient
        id={`${idPrefix}-stem`}
        x1="0%"
        y1="0%"
        x2="100%"
        y2="0%"
      >
        <stop offset="0%" stopColor="#466F40" />
        <stop offset="55%" stopColor="#284727" />
        <stop offset="100%" stopColor="#182E18" />
      </linearGradient>
      <filter
        id={`${idPrefix}-shadow`}
        x="-25%"
        y="-15%"
        width="150%"
        height="130%"
      >
        <feDropShadow
          dx="4"
          dy="8"
          stdDeviation="8"
          floodColor="#290209"
          floodOpacity="0.52"
        />
      </filter>
    </defs>
  );
}

function LeftCascade() {
  const idPrefix = "botanical-left";
  return (
    <svg
      viewBox="0 0 340 960"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full overflow-visible"
      preserveAspectRatio="xMinYMid slice"
    >
      <RoseDefinitions side="left" />
      <g filter={`url(#${idPrefix}-shadow)`}>
        {/* Main woody green thorny stems cascading down the left edge */}
        <path
          d="M-24,-28 C38,95 92,195 56,330 C26,445 78,565 44,705 C18,815 62,905 -12,995"
          stroke={`url(#${idPrefix}-stem)`}
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <path
          d="M44,158 C95,186 126,232 146,278"
          stroke={`url(#${idPrefix}-stem)`}
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M46,356 C96,386 124,434 114,484"
          stroke={`url(#${idPrefix}-stem)`}
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        <path
          d="M48,595 C106,574 148,608 168,660"
          stroke={`url(#${idPrefix}-stem)`}
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M36,790 C84,820 112,865 104,912"
          stroke={`url(#${idPrefix}-stem)`}
          strokeWidth="3.8"
          strokeLinecap="round"
        />

        {/* Realistic curved rose thorns along stems */}
        <path
          d="M28,112 L42,102 Q36,115 32,122 Z
             M63,248 L77,242 Q70,254 62,258 Z
             M42,418 L57,414 Q49,426 43,430 Z
             M56,512 L71,506 Q63,518 57,522 Z
             M47,652 L62,644 Q55,657 46,662 Z
             M98,194 L112,188 Q105,200 97,204 Z
             M118,590 L132,582 Q125,595 117,600 Z"
          fill="#4E2525"
        />

        {/* Compound & single serrated leaves */}
        <CompoundLeafSpray
          cx={68}
          cy={118}
          scale={1.15}
          rotation={68}
          idPrefix={idPrefix}
        />
        <CompoundLeafSpray
          cx={38}
          cy={276}
          scale={1.08}
          rotation={134}
          idPrefix={idPrefix}
        />
        <SerratedLeaflet
          cx={112}
          cy={226}
          scale={1.15}
          rotation={86}
          idPrefix={idPrefix}
        />
        <CompoundLeafSpray
          cx={88}
          cy={418}
          scale={1.05}
          rotation={78}
          idPrefix={idPrefix}
        />
        <SerratedLeaflet
          cx={40}
          cy={488}
          scale={1.1}
          rotation={142}
          idPrefix={idPrefix}
        />
        <CompoundLeafSpray
          cx={104}
          cy={576}
          scale={1.18}
          rotation={58}
          idPrefix={idPrefix}
        />
        <SerratedLeaflet
          cx={146}
          cy={632}
          scale={1.08}
          rotation={104}
          idPrefix={idPrefix}
        />
        <CompoundLeafSpray
          cx={38}
          cy={718}
          scale={1.2}
          rotation={128}
          idPrefix={idPrefix}
        />
        <CompoundLeafSpray
          cx={82}
          cy={848}
          scale={1.08}
          rotation={84}
          idPrefix={idPrefix}
        />

        {/* Rosebuds */}
        <RealisticRoseBud
          cx={146}
          cy={278}
          scale={1.02}
          rotation={36}
          idPrefix={idPrefix}
        />
        <RealisticRoseBud
          cx={114}
          cy={484}
          scale={0.94}
          rotation={154}
          idPrefix={idPrefix}
        />
        <RealisticRoseBud
          cx={104}
          cy={912}
          scale={1.0}
          rotation={144}
          idPrefix={idPrefix}
        />

        {/* Hero layered red roses */}
        <RealisticRose
          cx={42}
          cy={72}
          scale={1.06}
          rotation={16}
          idPrefix={idPrefix}
        />
        <RealisticRose
          cx={86}
          cy={186}
          scale={0.82}
          rotation={-24}
          idPrefix={idPrefix}
        />
        <RealisticRose
          cx={38}
          cy={370}
          scale={0.92}
          rotation={22}
          idPrefix={idPrefix}
        />
        <RealisticRose
          cx={164}
          cy={664}
          scale={0.78}
          rotation={30}
          idPrefix={idPrefix}
        />
        <RealisticRose
          cx={48}
          cy={772}
          scale={1.12}
          rotation={-14}
          idPrefix={idPrefix}
        />
      </g>
    </svg>
  );
}

function RightCascade() {
  const idPrefix = "botanical-right";
  return (
    <svg
      viewBox="0 0 340 960"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full overflow-visible"
      preserveAspectRatio="xMaxYMid slice"
    >
      <RoseDefinitions side="right" />
      <g
        transform="translate(340, 0) scale(-1, 1)"
        filter={`url(#${idPrefix}-shadow)`}
      >
        {/* Asymmetric natural stem cascade on the right edge */}
        <path
          d="M-20,-24 C44,115 86,230 50,365 C22,475 74,595 40,735 C16,835 58,915 -14,992"
          stroke={`url(#${idPrefix}-stem)`}
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <path
          d="M36,125 C92,148 130,192 152,240"
          stroke={`url(#${idPrefix}-stem)`}
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M46,420 C102,444 134,490 124,540"
          stroke={`url(#${idPrefix}-stem)`}
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        <path
          d="M46,645 C100,625 140,658 156,712"
          stroke={`url(#${idPrefix}-stem)`}
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Curved rose thorns */}
        <path
          d="M32,96 L46,88 Q38,100 32,106 Z
             M62,282 L76,276 Q69,288 61,292 Z
             M42,492 L58,488 Q49,500 42,504 Z
             M52,690 L66,684 Q58,696 49,700 Z
             M102,162 L116,154 Q109,166 101,171 Z
             M114,644 L128,638 Q121,650 113,654 Z"
          fill="#4E2525"
        />

        {/* Compound & single serrated leaves */}
        <CompoundLeafSpray
          cx={78}
          cy={124}
          scale={1.12}
          rotation={64}
          idPrefix={idPrefix}
        />
        <SerratedLeaflet
          cx={126}
          cy={192}
          scale={1.08}
          rotation={82}
          idPrefix={idPrefix}
        />
        <CompoundLeafSpray
          cx={40}
          cy={246}
          scale={1.14}
          rotation={132}
          idPrefix={idPrefix}
        />
        <CompoundLeafSpray
          cx={94}
          cy={458}
          scale={1.1}
          rotation={76}
          idPrefix={idPrefix}
        />
        <SerratedLeaflet
          cx={36}
          cy={542}
          scale={1.06}
          rotation={142}
          idPrefix={idPrefix}
        />
        <CompoundLeafSpray
          cx={98}
          cy={626}
          scale={1.16}
          rotation={54}
          idPrefix={idPrefix}
        />
        <CompoundLeafSpray
          cx={40}
          cy={764}
          scale={1.18}
          rotation={126}
          idPrefix={idPrefix}
        />
        <SerratedLeaflet
          cx={88}
          cy={862}
          scale={1.08}
          rotation={74}
          idPrefix={idPrefix}
        />

        {/* Rosebuds */}
        <RealisticRoseBud
          cx={152}
          cy={240}
          scale={1.02}
          rotation={38}
          idPrefix={idPrefix}
        />
        <RealisticRoseBud
          cx={124}
          cy={540}
          scale={0.94}
          rotation={152}
          idPrefix={idPrefix}
        />
        <RealisticRoseBud
          cx={86}
          cy={902}
          scale={0.98}
          rotation={142}
          idPrefix={idPrefix}
        />

        {/* Hero layered red roses */}
        <RealisticRose
          cx={48}
          cy={86}
          scale={1.04}
          rotation={-18}
          idPrefix={idPrefix}
        />
        <RealisticRose
          cx={62}
          cy={332}
          scale={0.96}
          rotation={18}
          idPrefix={idPrefix}
        />
        <RealisticRose
          cx={154}
          cy={714}
          scale={0.8}
          rotation={26}
          idPrefix={idPrefix}
        />
        <RealisticRose
          cx={44}
          cy={814}
          scale={1.1}
          rotation={-10}
          idPrefix={idPrefix}
        />
      </g>
    </svg>
  );
}

/**
 * Rich, natural botanical red rose illustrations cascading down the left and right edges.
 */
export function RoseBorders() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden select-none"
    >
      <div className="animate-sway-left absolute top-0 bottom-0 left-0 w-40 origin-left sm:w-56 md:w-72 lg:w-84 xl:w-96">
        <LeftCascade />
      </div>
      <div className="animate-sway-right absolute top-0 right-0 bottom-0 w-40 origin-right sm:w-56 md:w-72 lg:w-84 xl:w-96">
        <RightCascade />
      </div>
    </div>
  );
}
