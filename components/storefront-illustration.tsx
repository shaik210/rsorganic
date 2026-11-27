'use client'

import React from 'react'
import { cn } from '@/lib/utils'

export function StorefrontIllustration({ className }: { className?: string }) {
  return (
    <div className={cn('storefront-illustration-wrap', className)}>
      <svg
        viewBox="0 0 1000 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="storefront-illustration-svg"
        aria-label="RS Organics Architectural Storefront Line-Art Illustration - Hyderabad 500008"
        role="img"
      >
        <defs>
          {/* Subtle Ambient Radial Lighting from ceiling lamps */}
          <radialGradient id="lampGlow1" cx="50%" cy="0%" r="100%">
            <stop offset="0%" stopColor="#F5D076" stopOpacity="0.48" />
            <stop offset="50%" stopColor="#F5D076" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#F5D076" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="lampGlow2" cx="50%" cy="0%" r="100%">
            <stop offset="0%" stopColor="#F5D076" stopOpacity="0.58" />
            <stop offset="50%" stopColor="#F5D076" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#F5D076" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="lampGlow3" cx="50%" cy="0%" r="100%">
            <stop offset="0%" stopColor="#F5D076" stopOpacity="0.48" />
            <stop offset="50%" stopColor="#F5D076" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#F5D076" stopOpacity="0" />
          </radialGradient>

          {/* Projecting Blade Sign Ambient Glow */}
          <radialGradient id="signAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E2BA65" stopOpacity="0.45" />
            <stop offset="70%" stopColor="#E2BA65" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#E2BA65" stopOpacity="0" />
          </radialGradient>

          {/* Subtle Masonry / Brick Hatch Pattern */}
          <pattern id="facadeBricks" width="28" height="14" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="28" y2="0" stroke="#DEB866" strokeWidth="0.75" strokeOpacity="0.75" />
            <line x1="14" y1="0" x2="14" y2="7" stroke="#DEB866" strokeWidth="0.75" strokeOpacity="0.75" />
            <line x1="0" y1="7" x2="28" y2="7" stroke="#DEB866" strokeWidth="0.75" strokeOpacity="0.75" />
            <line x1="28" y1="7" x2="28" y2="14" stroke="#DEB866" strokeWidth="0.75" strokeOpacity="0.75" />
          </pattern>
        </defs>

        {/* ============================================================
            1. GROUND & SIDEWALK LEVEL
            ============================================================ */}
        {/* Main street baseline */}
        <line x1="30" y1="352" x2="970" y2="352" stroke="#F0C76C" strokeWidth="2" strokeLinecap="round" />
        {/* Lower curb / paver seam */}
        <line x1="30" y1="368" x2="970" y2="368" stroke="#DEB866" strokeWidth="1.2" strokeLinecap="round" />
        {/* Sidewalk paver expansion joints */}
        {[80, 180, 280, 380, 480, 580, 680, 780, 880].map((x) => (
          <line key={x} x1={x} y1="352" x2={x} y2="368" stroke="#DEB866" strokeWidth="1" strokeOpacity="0.85" />
        ))}

        {/* ============================================================
            2. BUILDING FACADE & FLANKING MASONRY WALLS
            ============================================================ */}
        {/* Left facade wall with subtle brick hatch */}
        <rect x="90" y="70" width="90" height="282" fill="url(#facadeBricks)" />
        <line x1="90" y1="70" x2="90" y2="352" stroke="#F0C76C" strokeWidth="1.8" />
        <line x1="180" y1="70" x2="180" y2="352" stroke="#F0C76C" strokeWidth="1.8" />

        {/* Right facade wall with subtle brick hatch */}
        <rect x="820" y="70" width="90" height="282" fill="url(#facadeBricks)" />
        <line x1="820" y1="70" x2="820" y2="352" stroke="#F0C76C" strokeWidth="1.8" />
        <line x1="910" y1="70" x2="910" y2="352" stroke="#F0C76C" strokeWidth="1.8" />

        {/* Architectural Upper Cornice / Lintel Beam above Awning */}
        <path
          d="M 70 58 L 930 58 L 930 72 L 70 72 Z"
          stroke="#F0C76C"
          strokeWidth="1.6"
          fill="#1C1813"
        />
        <line x1="70" y1="65" x2="930" y2="65" stroke="#E2BA65" strokeWidth="0.8" strokeOpacity="0.8" />

        {/* ============================================================
            3. CANTILEVERED BOUTIQUE AWNING & FASCIA
            ============================================================ */}
        {/* Awning Angled Roof Canopy */}
        <path
          d="M 140 72 L 105 130 L 895 130 L 860 72 Z"
          stroke="#E2BA65"
          strokeWidth="2"
          fill="#221C15"
        />
        {/* Awning Structural Standing Seams */}
        {[180, 250, 320, 390, 460, 540, 610, 680, 750, 820].map((x) => (
          <line
            key={x}
            x1={x - 18}
            y1="72"
            x2={x - 30}
            y2="130"
            stroke="#DEB866"
            strokeWidth="1"
            strokeOpacity="0.75"
          />
        ))}

        {/* Awning Cantilever Support Struts (Architectural Braces) */}
        <path d="M 105 130 L 140 130 L 140 95 Z" stroke="#F0C76C" strokeWidth="1.6" fill="none" />
        <path d="M 895 130 L 860 130 L 860 95 Z" stroke="#F0C76C" strokeWidth="1.6" fill="none" />
        <line x1="500" y1="72" x2="500" y2="130" stroke="#F0C76C" strokeWidth="1.4" strokeOpacity="0.85" />

        {/* Awning Fascia Beam / Signboard Strip */}
        <rect
          x="100"
          y="130"
          width="800"
          height="30"
          rx="3"
          stroke="#E2BA65"
          strokeWidth="1.8"
          fill="#1E1913"
        />
        <line x1="100" y1="133" x2="900" y2="133" stroke="#F5D076" strokeWidth="0.6" strokeOpacity="0.8" />

        {/* Fascia Branding Text - RS ORGANICS */}
        <text
          x="500"
          y="149"
          textAnchor="middle"
          fill="#F8DA9D"
          fontFamily="'Fraunces', Georgia, serif"
          fontSize="14.5"
          fontWeight="600"
          letterSpacing="0.24em"
        >
          RS ORGANICS
        </text>
        <text
          x="500"
          y="157.5"
          textAnchor="middle"
          fill="#D4A853"
          fontFamily="'Plus Jakarta Sans', sans-serif"
          fontSize="6.5"
          fontWeight="600"
          letterSpacing="0.22em"
        >
          NATURE IN EVERY DROP • HYDERABAD 500008
        </text>

        {/* Small Sidr Leaves flanking the sign */}
        <path
          d="M 335 147 C 330 144, 326 148, 328 152 C 332 153, 335 150, 335 147 Z"
          fill="#D4A853"
          stroke="#E2BA65"
          strokeWidth="0.6"
        />
        <path
          d="M 665 147 C 670 144, 674 148, 672 152 C 668 153, 665 150, 665 147 Z"
          fill="#D4A853"
          stroke="#E2BA65"
          strokeWidth="0.6"
        />

        {/* ============================================================
            4. PROJECTING CIRCULAR BLADE SIGN (LEFT WALL - TASHCO STYLE)
            ============================================================ */}
        {/* Wall Mounting Plate & Bracket Arms */}
        <rect x="132" y="176" width="6" height="48" rx="2" fill="#C5A059" stroke="#E2BA65" strokeWidth="1" />
        <line x1="138" y1="188" x2="162" y2="188" stroke="#E2BA65" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="138" y1="212" x2="162" y2="212" stroke="#E2BA65" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="138" y1="212" x2="162" y2="188" stroke="#DEB866" strokeWidth="1.2" />

        {/* Circular Sign Disc with Double Gold Rings and Glow */}
        <circle cx="162" cy="226" r="44" fill="url(#signAura)" />
        <circle
          cx="162"
          cy="226"
          r="34"
          stroke="#F8DA9D"
          strokeWidth="2.4"
          fill="#1C1812"
          className="sign-disc"
        />
        <circle cx="162" cy="226" r="29" stroke="#DEB866" strokeWidth="1" fill="none" />

        {/* RS Monogram & Botanical Tree Emblem inside blade sign */}
        {/* Tree Roots & Trunk */}
        <path
          d="M 162 238 L 162 228 M 159 238 L 162 233 L 165 238"
          stroke="#D4A853"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {/* Tree Canopy Leaves */}
        <circle cx="162" cy="216" r="5" stroke="#E2BA65" strokeWidth="1.2" fill="#241E15" />
        <circle cx="155" cy="219" r="3.5" stroke="#D4A853" strokeWidth="1" fill="#241E15" />
        <circle cx="169" cy="219" r="3.5" stroke="#D4A853" strokeWidth="1" fill="#241E15" />
        <circle cx="158" cy="225" r="3" stroke="#D4A853" strokeWidth="0.9" fill="#241E15" />
        <circle cx="166" cy="225" r="3" stroke="#D4A853" strokeWidth="0.9" fill="#241E15" />
        {/* Monogram letters R S */}
        <text
          x="162"
          y="233"
          textAnchor="middle"
          fill="#F8DA9D"
          fontFamily="'Fraunces', Georgia, serif"
          fontSize="9.5"
          fontWeight="700"
          letterSpacing="1"
        >
          RS
        </text>

        {/* ============================================================
            5. STOREFRONT GLASS WINDOW & ENTRY ARCHITECTURE
            ============================================================ */}
        {/* Outer bronze frame */}
        <rect
          x="180"
          y="160"
          width="640"
          height="192"
          stroke="#F0C76C"
          strokeWidth="2"
          fill="#18140F"
        />
        {/* Upper glass transom divider */}
        <line x1="180" y1="195" x2="820" y2="195" stroke="#F0C76C" strokeWidth="1.6" />
        {/* Vertical mullions in transom */}
        {[290, 400, 510, 620, 720].map((x) => (
          <line key={x} x1={x} y1="160" x2={x} y2="195" stroke="#DEB866" strokeWidth="1.2" />
        ))}

        {/* Vertical column dividing Main Display Window and Entrance Door */}
        <line x1="640" y1="195" x2="640" y2="352" stroke="#F0C76C" strokeWidth="2.2" />

        {/* ============================================================
            6. BOUTIQUE ENTRANCE GLASS DOOR (RIGHT BAY: x=640..820)
            ============================================================ */}
        {/* Door Frame */}
        <rect
          x="648"
          y="200"
          width="164"
          height="152"
          stroke="#E2BA65"
          strokeWidth="1.6"
          fill="none"
        />
        {/* Door Glass Pane */}
        <rect
          x="656"
          y="208"
          width="148"
          height="114"
          stroke="#DEB866"
          strokeWidth="0.8"
          strokeDasharray="8 4"
          fill="none"
        />
        {/* Architectural Long Brass Pull Handle */}
        <rect x="666" y="244" width="4.5" height="52" rx="2" fill="#F8DA9D" stroke="#E2BA65" strokeWidth="0.8" />
        <line x1="662" y1="248" x2="666" y2="248" stroke="#E2BA65" strokeWidth="1.4" />
        <line x1="662" y1="292" x2="666" y2="292" stroke="#E2BA65" strokeWidth="1.4" />

        {/* Door Bottom Kick Plate */}
        <rect x="656" y="326" width="148" height="23" stroke="#F0C76C" strokeWidth="1.2" fill="#241E15" />
        <line x1="656" y1="337" x2="804" y2="337" stroke="#DEB866" strokeWidth="0.8" />

        {/* Door Entry Threshold / Floor Sill */}
        <rect x="644" y="349" width="172" height="3" fill="#E2BA65" />

        {/* Potted Herb beside door entrance */}
        <path d="M 622 352 L 626 332 L 638 332 L 642 352 Z" stroke="#F0C76C" strokeWidth="1" fill="#201C15" />
        <path d="M 632 332 Q 630 318 634 310" stroke="#DEB866" strokeWidth="1.2" fill="none" />
        <circle cx="634" cy="310" r="3" stroke="#E2BA65" strokeWidth="0.8" fill="#241E15" />
        <circle cx="628" cy="318" r="2.5" stroke="#D4A853" strokeWidth="0.8" fill="#241E15" />

        {/* ============================================================
            7. INTERIOR APOTHECARY VIEW (LEFT BAY: x=180..640)
            ============================================================ */}
        {/* Soft Ambient Pendant Downlight Cones */}
        <polygon points="310,195 240,285 380,285" fill="url(#lampGlow1)" />
        <polygon points="435,195 365,285 505,285" fill="url(#lampGlow2)" />
        <polygon points="560,195 490,285 630,285" fill="url(#lampGlow3)" />

        {/* 3 Suspended Minimalist Pendant Lamps */}
        {/* Lamp 1 */}
        <line x1="310" y1="160" x2="310" y2="195" stroke="#E2BA65" strokeWidth="1.2" />
        <path d="M 302 198 L 318 198 L 314 192 L 306 192 Z" fill="#F8DA9D" stroke="#E2BA65" strokeWidth="0.8" />
        <circle cx="310" cy="201" r="2.2" fill="#FFF4D4" />

        {/* Lamp 2 */}
        <line x1="435" y1="160" x2="435" y2="195" stroke="#E2BA65" strokeWidth="1.2" />
        <path d="M 427 198 L 443 198 L 439 192 L 431 192 Z" fill="#F8DA9D" stroke="#E2BA65" strokeWidth="0.8" />
        <circle cx="435" cy="201" r="2.2" fill="#FFF4D4" />

        {/* Lamp 3 */}
        <line x1="560" y1="160" x2="560" y2="195" stroke="#E2BA65" strokeWidth="1.2" />
        <path d="M 552 198 L 568 198 L 564 192 L 556 192 Z" fill="#F8DA9D" stroke="#E2BA65" strokeWidth="0.8" />
        <circle cx="560" cy="201" r="2.2" fill="#FFF4D4" />

        {/* Back Wall Apothecary Display Shelves */}
        {/* Floating Shelf 1 */}
        <line x1="205" y1="214" x2="620" y2="214" stroke="#F0C76C" strokeWidth="1.8" />
        {/* Shelving Bracket Supports */}
        <line x1="225" y1="214" x2="225" y2="222" stroke="#DEB866" strokeWidth="1" />
        <line x1="340" y1="214" x2="340" y2="222" stroke="#DEB866" strokeWidth="1" />
        <line x1="480" y1="214" x2="480" y2="222" stroke="#DEB866" strokeWidth="1" />
        <line x1="600" y1="214" x2="600" y2="222" stroke="#DEB866" strokeWidth="1" />

        {/* Dropper Bottles & Tinctures on Shelf 1 */}
        {[215, 235, 255, 275, 345, 365, 385, 490, 510, 530, 585, 605].map((bx, i) => (
          <g key={`b1-${bx}`}>
            <rect
              x={bx}
              y={200 + (i % 2 === 0 ? 0 : 3)}
              width={i % 3 === 0 ? 8.5 : 7}
              height={14 - (i % 2 === 0 ? 0 : 3)}
              rx="1.5"
              stroke="#D4A853"
              strokeWidth="0.9"
              fill="#221C15"
            />
            <rect x={bx + 2} y={197 + (i % 2 === 0 ? 0 : 3)} width="3.5" height="3" rx="0.5" fill="#E2BA65" />
            <line x1={bx + 3.75} y1={197 + (i % 2 === 0 ? 0 : 3)} x2={bx + 3.75} y2={194 + (i % 2 === 0 ? 0 : 3)} stroke="#F8DA9D" strokeWidth="0.8" />
          </g>
        ))}

        {/* Floating Shelf 2 (Left side) */}
        <line x1="205" y1="236" x2="370" y2="236" stroke="#F0C76C" strokeWidth="1.5" />
        {[215, 235, 255, 275, 295, 315, 335, 355].map((bx, i) => (
          <g key={`b2-${bx}`}>
            <rect
              x={bx}
              y={225}
              width={i % 2 === 0 ? 7.5 : 6.5}
              height="11"
              rx="1"
              stroke="#DEB866"
              strokeWidth="0.8"
              fill="#201B14"
            />
            <rect x={bx + 1.8} y={222.5} width="3.5" height="2.5" fill="#C5A059" />
          </g>
        ))}

        {/* Framed Botanical Apothecary Charter / Certificate on Wall */}
        <rect x="210" y="248" width="46" height="38" rx="2" stroke="#F0C76C" strokeWidth="1.2" fill="#201C15" />
        <rect x="214" y="252" width="38" height="30" stroke="#DEB866" strokeWidth="0.6" fill="none" />
        {/* Sidr leaf line inside frame */}
        <path d="M 233 274 Q 230 262 233 258 Q 236 262 233 274" stroke="#E2BA65" strokeWidth="1" fill="none" />
        <line x1="222" y1="277" x2="244" y2="277" stroke="#DEB866" strokeWidth="0.6" />

        {/* Artisanal Experience Counter (Front counter structure) */}
        {/* Polished Countertop Surface */}
        <rect
          x="285"
          y="266"
          width="295"
          height="8"
          rx="2"
          stroke="#F8DA9D"
          strokeWidth="1.4"
          fill="#C5A059"
        />
        {/* Main Counter Base with fine architectural fluting */}
        <rect
          x="292"
          y="274"
          width="282"
          height="78"
          stroke="#F0C76C"
          strokeWidth="1.6"
          fill="#1C1813"
        />
        {/* Architectural horizontal grooved slats */}
        {[282, 290, 298, 306, 314, 322, 330, 338, 346].map((y) => (
          <line
            key={y}
            x1="294"
            y1={y}
            x2="572"
            y2={y}
            stroke="#DEB866"
            strokeWidth="0.9"
            strokeOpacity="0.7"
          />
        ))}

        {/* ============================================================
            8. ARTISAN SILHOUETTE & COUNTERTOP APOTHECARY TOOLS
            ============================================================ */}
        {/* The Artisan Herbalist Silhouette (behind the counter) */}
        {/* Head & Hair Knot */}
        <circle cx="436" cy="226" r="10.5" stroke="#E2BA65" strokeWidth="1.6" fill="#221C16" />
        {/* Bun / Cap */}
        <path d="M 431 217 Q 436 212 441 217 Z" stroke="#E2BA65" strokeWidth="1" fill="#E2BA65" />
        {/* Neck */}
        <line x1="433" y1="236" x2="433" y2="242" stroke="#F0C76C" strokeWidth="1.4" />
        <line x1="439" y1="236" x2="439" y2="242" stroke="#F0C76C" strokeWidth="1.4" />
        {/* Shoulders & Apron Silhouette */}
        <path
          d="M 412 254 Q 436 246 460 254 L 464 266 L 408 266 Z"
          stroke="#E2BA65"
          strokeWidth="1.6"
          fill="#1D1913"
        />
        {/* Cross-back apron straps */}
        <line x1="426" y1="248" x2="436" y2="258" stroke="#DEB866" strokeWidth="1.2" />
        <line x1="446" y1="248" x2="436" y2="258" stroke="#DEB866" strokeWidth="1.2" />

        {/* Items on the Countertop: */}
        {/* 1. Cash Register / iPad POS Terminal (like Tashco in Image 2) */}
        <line x1="535" y1="266" x2="535" y2="253" stroke="#E2BA65" strokeWidth="1.4" />
        <rect
          x="526"
          y="238"
          width="20"
          height="14"
          rx="1.5"
          stroke="#F8DA9D"
          strokeWidth="1.4"
          fill="#241E16"
          transform="rotate(-10 526 238)"
        />
        <line x1="528" y1="246" x2="542" y2="243.5" stroke="#DEB866" strokeWidth="0.8" />

        {/* 2. Sidr Elixir Amber Dropper Bottle */}
        <rect x="325" y="246" width="10" height="20" rx="2" stroke="#F8DA9D" strokeWidth="1.2" fill="#241E15" />
        <rect x="327.5" y="242" width="5" height="4" rx="0.5" fill="#E2BA65" />
        <line x1="330" y1="242" x2="330" y2="238" stroke="#F8DA9D" strokeWidth="1" />
        <line x1="327" y1="254" x2="333" y2="254" stroke="#DEB866" strokeWidth="0.8" />

        {/* 3. Stacked Lip Balm / Butter Tins */}
        <ellipse cx="348" cy="262" rx="9" ry="3" stroke="#E2BA65" strokeWidth="1.2" fill="#221C16" />
        <ellipse cx="348" cy="258" rx="8" ry="2.6" stroke="#F8DA9D" strokeWidth="1" fill="#221C16" />

        {/* 4. Sidr Leaf Mortar & Pestle (Traditional Craft) */}
        <path
          d="M 372 257 Q 381 268 390 257 Z"
          stroke="#E2BA65"
          strokeWidth="1.4"
          fill="#241E16"
        />
        <line x1="384" y1="257" x2="391" y2="248" stroke="#F8DA9D" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M 395 260 Q 399 256 403 260" stroke="#DEB866" strokeWidth="1" fill="none" />

        {/* 5. Apothecary Dropper Test Vials */}
        <rect x="475" y="250" width="6" height="16" rx="1.5" stroke="#F0C76C" strokeWidth="1" fill="#201C15" />
        <rect x="485" y="252" width="6" height="14" rx="1.5" stroke="#F0C76C" strokeWidth="1" fill="#201C15" />

        {/* ============================================================
            9. POTTED SIDR TREE / BOTANICALS (LEFT OF COUNTER)
            ============================================================ */}
        {/* Ceramic Fluted Planter Pot */}
        <path
          d="M 232 352 L 238 316 L 268 316 L 274 352 Z"
          stroke="#E2BA65"
          strokeWidth="1.6"
          fill="#201B14"
        />
        <line x1="235" y1="324" x2="271" y2="324" stroke="#DEB866" strokeWidth="0.8" />
        <line x1="237" y1="334" x2="269" y2="334" stroke="#DEB866" strokeWidth="0.8" />

        {/* Branching Sidr Tree Trunk & Leaves */}
        <path
          d="M 253 316 Q 251 298 248 285 Q 242 272 245 258"
          stroke="#D4A853"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 250 292 Q 259 285 265 275"
          stroke="#D4A853"
          strokeWidth="1.3"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 246 270 Q 236 264 232 254"
          stroke="#D4A853"
          strokeWidth="1.2"
          fill="none"
          strokeLinecap="round"
        />

        {/* Individual Sidr Leaves on branches */}
        <circle cx="245" cy="254" r="3.5" stroke="#E2BA65" strokeWidth="1" fill="#241E15" />
        <circle cx="239" cy="260" r="3" stroke="#D4A853" strokeWidth="0.9" fill="#241E15" />
        <circle cx="251" cy="262" r="3.2" stroke="#D4A853" strokeWidth="0.9" fill="#241E15" />
        <circle cx="265" cy="273" r="3.4" stroke="#E2BA65" strokeWidth="1" fill="#241E15" />
        <circle cx="270" cy="279" r="2.8" stroke="#D4A853" strokeWidth="0.9" fill="#241E15" />
        <circle cx="231" cy="252" r="3" stroke="#E2BA65" strokeWidth="0.9" fill="#241E15" />
        <circle cx="227" cy="257" r="2.5" stroke="#D4A853" strokeWidth="0.8" fill="#241E15" />

        {/* Hanging Trailing Plant from ceiling on the right */}
        <line x1="620" y1="160" x2="620" y2="182" stroke="#F0C76C" strokeWidth="0.9" />
        <path d="M 614 182 Q 620 188 626 182 Z" stroke="#E2BA65" strokeWidth="1" fill="#241E15" />
        <path d="M 617 186 Q 614 196 616 204" stroke="#DEB866" strokeWidth="0.9" fill="none" />
        <path d="M 623 186 Q 626 198 624 208" stroke="#DEB866" strokeWidth="0.9" fill="none" />
      </svg>
    </div>
  )
}
