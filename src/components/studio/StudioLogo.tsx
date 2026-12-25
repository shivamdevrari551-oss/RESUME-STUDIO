"use client";

export function StudioLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      {/* Original 3D Isometric Metallic Sheet Logo */}
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 drop-shadow-[0_4px_14px_rgba(187,204,215,0.22)]"
      >
        <defs>
          <linearGradient id="rs-steel" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D7E2EA" />
            <stop offset="52%" stopColor="#BBCCD7" />
            <stop offset="100%" stopColor="#646973" />
          </linearGradient>
          <linearGradient id="rs-dark" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#171717" />
            <stop offset="100%" stopColor="#0C0C0C" />
          </linearGradient>
        </defs>
        {/* Back 3D floating plane */}
        <rect
          x="10"
          y="4"
          width="24"
          height="30"
          rx="4"
          fill="url(#rs-dark)"
          stroke="#646973"
          strokeOpacity="0.5"
          strokeWidth="1.2"
        />
        {/* Front brushed steel sheet */}
        <rect
          x="5"
          y="8"
          width="24"
          height="28"
          rx="4"
          fill="url(#rs-steel)"
        />
        {/* Architectural lines */}
        <rect x="9.5" y="13.5" width="11" height="2.4" rx="1.2" fill="#0C0C0C" />
        <rect x="9.5" y="18.5" width="15" height="1.6" rx="0.8" fill="#171717" fillOpacity="0.65" />
        <rect x="9.5" y="22.5" width="13" height="1.6" rx="0.8" fill="#171717" fillOpacity="0.5" />
        <rect x="9.5" y="27.5" width="8" height="3.2" rx="1.4" fill="#0C0C0C" />
      </svg>

      {!compact && (
        <div className="leading-none">
          <div className="heading-ice-steel font-heading text-sm font-bold tracking-[0.18em] uppercase sm:text-base">
            RESUME STUDIO
          </div>
          <div className="mt-1 text-[10px] font-medium tracking-[0.22em] text-[#646973] uppercase">
            3D Spatial Design
          </div>
        </div>
      )}
    </div>
  );
}
