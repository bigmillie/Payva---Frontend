"use client";

import { useReducedMotion } from "framer-motion";

/*
 * Corridors on the world map behind the home hero. Below xl the map
 * picture is drawn here; from xl up the hero tiles it across the whole
 * background instead (.hero-map-tile), so this only adds the routes.
 *
 * World map behind the home hero, with Payva's three corridors drawn on it.
 * Everything is laid out on a 1440 × 800 canvas; the map image
 * (public/assets/hero/world-map-dots.svg) is a Miller projection fitted so
 * Toronto, London and Abuja land on the three points below.
 */

type Point = [number, number];

const CANADA: Point = [636, 325];
const UK: Point = [957, 287];
const NIGERIA: Point = [990, 470];

const routes: { from: Point; via: Point; to: Point; seconds: number }[] = [
  { from: CANADA, via: [800, 150], to: UK, seconds: 19 },
  { from: CANADA, via: [850, 310], to: NIGERIA, seconds: 23 },
  { from: UK, via: [1040, 365], to: NIGERIA, seconds: 15 },
];

const curve = ({ from, via, to }: (typeof routes)[number]) =>
  `M${from} Q${via} ${to}`;

// Out along the curve and back along the same curve, so a plane following
// it with rotate="auto" turns around at each end.
const roundTrip = ({ from, via, to }: (typeof routes)[number]) =>
  `M${from} Q${via} ${to} Q${via} ${from}`;

const PlaneShape = () => (
  <>
    <path d="M15 0 L-13 -11 L-8 0 Z" fill="#ffffff" />
    <path d="M15 0 L-8 0 L-13 11 Z" fill="#b9cfd2" />
  </>
);

export default function CorridorMap() {
  const reduceMotion = useReducedMotion();

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- decorative SVG, no optimisation needed */}
      <img
        src="/assets/hero/world-map-dots.svg"
        alt=""
        className="absolute inset-0 h-full w-full [mask-image:linear-gradient(90deg,rgba(0,0,0,.4)_24%,#000_42%)] xl:hidden"
      />
      <svg
        viewBox="0 0 1440 800"
        role="img"
        aria-label="Payva corridors: Canada, the United Kingdom and Nigeria, linked to each other"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <clipPath id="hero-flag-clip">
            <circle cx="21" cy="20" r="13" />
          </clipPath>
        </defs>

        <g
          fill="none"
          stroke="#a5f3ec"
          strokeWidth="2.6"
          strokeDasharray="10 8"
        >
          {routes.map((route) => (
            <path key={curve(route)} d={curve(route)} />
          ))}
        </g>

        <g fill="#5acac6">
          {[CANADA, UK, NIGERIA].map(([x, y]) => (
            <circle
              key={`halo-${x}`}
              className="hero-halo"
              cx={x}
              cy={y}
              r="20"
              opacity=".3"
            />
          ))}
        </g>
        <g fill="#ffffff" stroke="#00a99d" strokeWidth="4">
          {[CANADA, UK, NIGERIA].map(([x, y]) => (
            <circle key={`dot-${x}`} cx={x} cy={y} r="7" />
          ))}
        </g>

        {!reduceMotion &&
          routes.map((route) => (
            <g key={`plane-${curve(route)}`}>
              <PlaneShape />
              {/* Fly 12%→88% of the way out, turn, fly back, repeat. */}
              <animateMotion
                dur={`${route.seconds}s`}
                repeatCount="indefinite"
                rotate="auto"
                path={roundTrip(route)}
                keyPoints="0.06;0.44;0.56;0.94"
                keyTimes="0;0.48;0.52;1"
                calcMode="spline"
                keySplines="0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1"
              />
            </g>
          ))}

        <g style={{ fontFamily: "inherit" }} fill="#0e2136">
          <g transform="translate(566 346)">
            <rect width="140" height="40" rx="20" fill="#ffffff" />
            <g clipPath="url(#hero-flag-clip)">
              <rect x="8" y="7" width="26" height="26" fill="#ffffff" />
              <rect x="8" y="7" width="7" height="26" fill="#d52b1e" />
              <rect x="27" y="7" width="7" height="26" fill="#d52b1e" />
              <path
                d="M21 12 L23 16 L26 15.5 L25 20 L22 23 L21.5 27 L20.5 27 L20 23 L17 20 L16 15.5 L19 16 Z"
                fill="#d52b1e"
              />
            </g>
            <circle cx="21" cy="20" r="13" fill="none" stroke="#c9d6d8" />
            <text x="42" y="25.5" fontSize="16" fontWeight="700">
              CAD
            </text>
            <text x="79" y="25" fontSize="14">
              Canada
            </text>
          </g>

          <g transform="translate(906 194)">
            <rect width="112" height="40" rx="20" fill="#ffffff" />
            <g clipPath="url(#hero-flag-clip)">
              <rect x="8" y="7" width="26" height="26" fill="#012169" />
              <path
                d="M8 7 L34 33 M34 7 L8 33"
                stroke="#ffffff"
                strokeWidth="5"
              />
              <path
                d="M8 7 L34 33 M34 7 L8 33"
                stroke="#c8102e"
                strokeWidth="2"
              />
              <path d="M21 7 V33 M8 20 H34" stroke="#ffffff" strokeWidth="8" />
              <path
                d="M21 7 V33 M8 20 H34"
                stroke="#c8102e"
                strokeWidth="4.5"
              />
            </g>
            <text x="42" y="25.5" fontSize="16" fontWeight="700">
              GBP
            </text>
            <text x="79" y="25" fontSize="14">
              UK
            </text>
          </g>

          <g transform="translate(876 494)">
            <rect width="140" height="40" rx="20" fill="#ffffff" />
            <g clipPath="url(#hero-flag-clip)">
              <rect x="8" y="7" width="26" height="26" fill="#ffffff" />
              <rect x="8" y="7" width="9" height="26" fill="#008751" />
              <rect x="25" y="7" width="9" height="26" fill="#008751" />
            </g>
            <circle cx="21" cy="20" r="13" fill="none" stroke="#c9d6d8" />
            <text x="42" y="25.5" fontSize="16" fontWeight="700">
              NGN
            </text>
            <text x="81" y="25" fontSize="14">
              Nigeria
            </text>
          </g>
        </g>
      </svg>
    </>
  );
}
