"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Bike, Clock, Route as RouteIcon } from "lucide-react";
import { RIDE_ROUTES, type RideRoute } from "@/lib/constants";
import { useSmoothScroll } from "@/components/SmoothScroll";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function DifficultyBars({ count }: { count: 2 | 3 | 4 }) {
  return (
    <span className="inline-flex items-end gap-0.5" aria-hidden="true">
      {[1, 2, 3, 4].map((bar) => (
        <span
          key={bar}
          className={`w-1 rounded-xs ${
            bar <= count ? "bg-[#FFB347]" : "bg-white/20"
          }`}
          style={{ height: `${6 + bar * 3}px` }}
        />
      ))}
    </span>
  );
}

function ElevationChart({
  route,
  compact = false,
}: {
  route: RideRoute;
  compact?: boolean;
}) {
  const w = 320;
  const h = compact ? 58 : 96;
  const maxVal = 100;
  const stepX = w / (route.elevationPoints.length - 1);

  const linePoints = route.elevationPoints
    .map((val, i) => {
      const x = (i * stepX).toFixed(1);
      const y = (h - (val / maxVal) * (h - 12) - 4).toFixed(1);
      return `${x},${y}`;
    })
    .join(" ");

  const areaPath = `M0,${h} L${linePoints.replace(/ /g, " L")} L${w},${h} Z`;
  const gradId = `elev-${route.id}`;

  return (
    <div className="mt-3">
      <div className="flex items-stretch gap-2">
        {!compact && route.yLabels && (
          <div className="flex flex-col justify-between text-[9px] text-[#7E90A8] tabular-nums">
            {route.yLabels.map((lbl) => (
              <span key={lbl}>{lbl}</span>
            ))}
          </div>
        )}
        <svg
          viewBox={`0 0 ${w} ${h}`}
          className={`w-full ${compact ? "h-14" : "h-24"}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFB347" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#FFB347" stopOpacity="0.04" />
            </linearGradient>
          </defs>
          <path d={areaPath} fill={`url(#${gradId})`} />
          <polyline
            fill="none"
            stroke="#FFB347"
            strokeWidth="2.2"
            points={linePoints}
          />
        </svg>
      </div>

      {!compact && route.xLabels && (
        <div className="mt-1.5 flex justify-between pl-10 text-[9px] text-[#7E90A8]">
          {route.xLabels.map((lbl) => (
            <span key={lbl}>{lbl}</span>
          ))}
        </div>
      )}
    </div>
  );
}

function RouteCard({
  route,
  compact = false,
}: {
  route: RideRoute;
  compact?: boolean;
}) {
  const barColor =
    route.accent === "magenta"
      ? "bg-[#FF2E88] shadow-[0_0_12px_rgba(255,46,136,0.75)]"
      : "bg-[#2EE6D6] shadow-[0_0_12px_rgba(46,230,214,0.75)]";

  return (
    <article
      className={`glass-lite ${
        route.accent === "magenta" ? "glass-rim-magenta" : "glass-rim-teal"
      } rounded-[18px] p-5`}
    >
      <div className="flex items-center gap-2.5">
        <span className={`h-5 w-1 rounded-full ${barColor}`} />
        <h3 className="headline-display text-2xl sm:text-3xl text-white">
          {route.title}
        </h3>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-white/10 pb-3 text-xs font-semibold tracking-wider text-white/90 uppercase">
        <span className="inline-flex items-center gap-1.5">
          <RouteIcon className="h-3.5 w-3.5 text-[#2EE6D6]" aria-hidden="true" />
          {route.distanceLabel}
        </span>
        <span className="text-white/25">|</span>
        <span className="inline-flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-[#B6C4D8]" aria-hidden="true" />
          {route.durationLabel}
        </span>
        <span className="text-white/25">|</span>
        <span className="inline-flex items-center gap-1.5">
          <DifficultyBars count={route.difficultyBars} />
          {route.difficulty}
        </span>
      </div>

      <ElevationChart route={route} compact={compact} />
    </article>
  );
}

export default function Routes() {
  const [day1, day2, day3] = RIDE_ROUTES;
  const sectionRef = useRef<HTMLElement>(null);
  const routePathRef = useRef<SVGPathElement>(null);
  const bikeGroupRef = useRef<SVGGElement>(null);
  const wp1PinRef = useRef<SVGGElement>(null);
  const wp2PinRef = useRef<SVGGElement>(null);
  const wp3PinRef = useRef<SVGGElement>(null);
  const wp1LabelRef = useRef<HTMLDivElement>(null);
  const wp2LabelRef = useRef<HTMLDivElement>(null);
  const wp3LabelRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useSmoothScroll();

  useGSAP(
    () => {
      const sectionEl = sectionRef.current;
      const pathEl = routePathRef.current;
      const bikeEl = bikeGroupRef.current;
      if (!sectionEl || !pathEl || !bikeEl) return;

      const totalLength = pathEl.getTotalLength();

      const positionBikeAt = (distance: number) => {
        const clamped = Math.max(0, Math.min(totalLength, distance));
        const pt = pathEl.getPointAtLength(clamped);
        const ptPrev = pathEl.getPointAtLength(Math.max(0, clamped - 2));
        const ptNext = pathEl.getPointAtLength(
          Math.min(totalLength, clamped + 2)
        );
        const angleDeg =
          (Math.atan2(ptNext.y - ptPrev.y, ptNext.x - ptPrev.x) * 180) /
          Math.PI;

        bikeEl.setAttribute(
          "transform",
          `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)}) rotate(${angleDeg.toFixed(1)})`
        );
      };

      const setWaypointOpacity = (
        pin: SVGGElement | null,
        label: HTMLDivElement | null,
        opacity: number
      ) => {
        const val = opacity.toFixed(2);
        if (pin) pin.style.opacity = val;
        if (label) {
          label.style.opacity = val;
          label.style.transform = `translate3d(0, ${((1 - opacity) * 6).toFixed(1)}px, 0)`;
        }
      };

      if (reducedMotion) {
        pathEl.style.strokeDasharray = `${totalLength}`;
        pathEl.style.strokeDashoffset = "0";
        positionBikeAt(totalLength);
        setWaypointOpacity(wp1PinRef.current, wp1LabelRef.current, 1);
        setWaypointOpacity(wp2PinRef.current, wp2LabelRef.current, 1);
        setWaypointOpacity(wp3PinRef.current, wp3LabelRef.current, 1);
        return;
      }

      pathEl.style.strokeDasharray = `${totalLength}`;
      pathEl.style.strokeDashoffset = `${totalLength}`;
      positionBikeAt(0);
      setWaypointOpacity(wp1PinRef.current, wp1LabelRef.current, 0);
      setWaypointOpacity(wp2PinRef.current, wp2LabelRef.current, 0);
      setWaypointOpacity(wp3PinRef.current, wp3LabelRef.current, 0);

      const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

      const st = ScrollTrigger.create({
        trigger: sectionEl,
        start: "top 78%",
        end: "top 18%",
        scrub: 0.4,
        onUpdate: (self) => {
          const p = clamp01(self.progress);
          const drawn = totalLength * p;
          pathEl.style.strokeDashoffset = `${(totalLength - drawn).toFixed(2)}`;
          positionBikeAt(drawn);

          // Fade in waypoint pins & labels as the drawn line reaches them
          setWaypointOpacity(
            wp1PinRef.current,
            wp1LabelRef.current,
            clamp01((p - 0.01) / 0.1)
          );
          setWaypointOpacity(
            wp2PinRef.current,
            wp2LabelRef.current,
            clamp01((p - 0.48) / 0.1)
          );
          setWaypointOpacity(
            wp3PinRef.current,
            wp3LabelRef.current,
            clamp01((p - 0.9) / 0.1)
          );
        },
      });

      return () => {
        st.kill();
      };
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      ref={sectionRef}
      id="routes"
      className="relative flex min-h-screen w-full items-center px-4 sm:px-6 pt-28 pb-20"
    >
      <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-6">
        {/* Header */}
        <div className="max-w-lg">
          <h2 className="headline-display text-5xl sm:text-6xl text-white">
            RIDE ROUTES
          </h2>
          <span className="accent-bar mt-2" />
          <p className="mt-4 text-xs sm:text-sm leading-relaxed tracking-[0.18em] text-[#D8E2F0] uppercase">
            THREE EPIC RIDES THROUGH THE BREATHTAKING LANDSCAPES OF NORTHEAST
            INDIA.
          </p>
        </div>

        {/* 3-Column Mockup Layout: Day 1 Card | Glowing Terrain Route Map | Day 2 + Day 3 Cards */}
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <RouteCard route={day1} />
          </div>

          {/* Center glowing SVG route map (Step 6c draws path + moves bike) */}
          <div className="relative flex h-64 sm:h-80 lg:h-[380px] items-center justify-center lg:col-span-4">
            <svg
              viewBox="0 0 360 320"
              className="h-full w-full overflow-visible"
              aria-label="Festival rideout mountain route map"
            >
              <defs>
                <filter id="route-glow">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Subtle topographic grid arcs */}
              <path
                d="M20 260 Q95 210 175 235 T330 160"
                fill="none"
                stroke="rgba(46, 230, 214, 0.16)"
                strokeWidth="1"
              />
              <path
                d="M10 190 Q110 130 205 165 T350 95"
                fill="none"
                stroke="rgba(46, 230, 214, 0.14)"
                strokeWidth="1"
              />

              {/* Base dim track */}
              <path
                d="M36 282 C88 266, 118 232, 148 214 C180 194, 174 166, 206 146 C244 122, 266 106, 286 68 C294 52, 304 42, 320 34"
                fill="none"
                stroke="rgba(255, 179, 71, 0.22)"
                strokeWidth="4"
                strokeLinecap="round"
              />

              {/* Animated glowing route path (stroke-dashoffset scrubbed by ScrollTrigger) */}
              <path
                ref={routePathRef}
                id="ride-route-path"
                d="M36 282 C88 266, 118 232, 148 214 C180 194, 174 166, 206 146 C244 122, 266 106, 286 68 C294 52, 304 42, 320 34"
                fill="none"
                stroke="#FFB347"
                strokeWidth="4"
                strokeLinecap="round"
                filter="url(#route-glow)"
              />

              {/* Waypoint Pins (fade in as the line reaches each one) */}
              <g ref={wp1PinRef} transform="translate(36, 282)" style={{ opacity: 0 }}>
                <circle r="7" fill="#FFB347" />
                <circle r="13" fill="#FFB347" opacity="0.25" />
              </g>
              <g ref={wp2PinRef} transform="translate(206, 146)" style={{ opacity: 0 }}>
                <circle r="6" fill="#FFB347" />
                <circle r="12" fill="#FFB347" opacity="0.25" />
              </g>
              <g ref={wp3PinRef} transform="translate(320, 34)" style={{ opacity: 0 }}>
                <circle r="7" fill="#FFB347" />
                <circle r="14" fill="#FFB347" opacity="0.3" />
              </g>

              {/* Moving motorcycle badge driven by getPointAtLength */}
              <g
                ref={bikeGroupRef}
                id="ride-route-bike"
                transform="translate(36, 282)"
                aria-hidden="true"
              >
                <circle
                  r="16"
                  fill="#070B14"
                  fillOpacity="0.92"
                  stroke="#FFB347"
                  strokeWidth="2"
                />
                <Bike
                  x={-9}
                  y={-9}
                  width={18}
                  height={18}
                  color="#FFB347"
                />
              </g>
            </svg>

            {/* Waypoint labels matching 04-routes.png */}
            <div
              ref={wp1LabelRef}
              style={{ opacity: 0 }}
              className="pointer-events-none absolute bottom-2 left-12 rounded-lg border border-white/20 bg-[#070B14]/85 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-white uppercase will-change-transform"
            >
              {day1.waypointLabel}
            </div>
            <div
              ref={wp2LabelRef}
              style={{ opacity: 0 }}
              className="pointer-events-none absolute top-[43%] left-[56%] rounded-lg border border-white/20 bg-[#070B14]/85 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-white uppercase will-change-transform"
            >
              {day2.waypointLabel}
            </div>
            <div
              ref={wp3LabelRef}
              style={{ opacity: 0 }}
              className="pointer-events-none absolute top-2 right-2 rounded-lg border border-white/20 bg-[#070B14]/85 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-white uppercase will-change-transform"
            >
              {day3.waypointLabel}
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-4">
            <RouteCard route={day2} compact />
            <RouteCard route={day3} compact />
          </div>
        </div>
      </div>
    </section>
  );
}
