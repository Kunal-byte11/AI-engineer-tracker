export function BrandLogo({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="aet-bg"
          x1="4"
          y1="4"
          x2="36"
          y2="36"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#4f46e5" />
          <stop offset="55%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
      </defs>

      <rect x="2" y="2" width="36" height="36" rx="10" fill="url(#aet-bg)" />
      <rect
        x="2.5"
        y="2.5"
        width="35"
        height="35"
        rx="9.5"
        stroke="white"
        strokeOpacity="0.18"
      />

      {/* Neural network nodes + roadmap check path */}
      <circle cx="12" cy="13" r="2.2" fill="white" fillOpacity="0.9" />
      <circle cx="28" cy="12" r="2.2" fill="#a7f3d0" />
      <circle cx="12" cy="27" r="2.2" fill="white" fillOpacity="0.65" />

      <path
        d="M12 13L18.5 19.5M12 27L18.5 19.5"
        stroke="white"
        strokeOpacity="0.45"
        strokeWidth="1.75"
        strokeLinecap="round"
      />

      {/* Crisp checkmark / completion spark */}
      <path
        d="M13.5 20.5L18.2 25.2L28 14.5"
        stroke="white"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
