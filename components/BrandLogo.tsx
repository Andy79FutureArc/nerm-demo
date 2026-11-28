import { EVENT_SHORT_BOTTOM, EVENT_SHORT_TOP } from "@/lib/constants";

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

/**
 * Mountain-peak outline mark + stacked uppercase festival name matching the
 * approved mockups. Shared by Nav and Info footer.
 */
export default function BrandLogo({
  compact = false,
  className = "",
}: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        viewBox="0 0 64 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={compact ? "h-6 w-11 shrink-0" : "h-7 w-13 shrink-0"}
        aria-hidden="true"
      >
        <path
          d="M2 30L18 9L27 21L36 6L52 28L62 30"
          stroke="#F5F7FA"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11 21L18 14L24 21M30 17L36 10L44 21"
          stroke="#2EE6D6"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.85"
        />
        <path
          d="M20 30L30 19L37 26L45 18L56 30"
          stroke="#F5F7FA"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.7"
        />
      </svg>

      <span className="flex flex-col text-left leading-[0.95]">
        <span className="font-display-clean text-sm sm:text-base tracking-[0.14em] text-[#F5F7FA]">
          {EVENT_SHORT_TOP}
        </span>
        <span className="font-display-clean text-sm sm:text-base tracking-[0.14em] text-[#F5F7FA]">
          {EVENT_SHORT_BOTTOM}
        </span>
      </span>
    </span>
  );
}
