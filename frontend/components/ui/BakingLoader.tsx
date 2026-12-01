interface BakingLoaderProps {
  className?: string;
  message?: string;
  ariaLabel?: string;
}

export function BakingLoader({
  className = "",
  message = "Baking...",
  ariaLabel,
}: BakingLoaderProps) {
  return (
    <div
      className={`flex flex-col items-center gap-3 ${className}`}
      role="status"
      aria-live="polite"
      aria-label={ariaLabel ?? message}
    >
      <div className="baking-loader-scene" aria-hidden="true">
        <div className="baking-loader-steam">
          <span />
          <span />
          <span />
        </div>
        <svg
          className="baking-loader-cake"
          viewBox="0 0 72 80"
          width="54"
          height="60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <ellipse cx="36" cy="72" rx="28" ry="5" fill="#6a1f87" opacity="0.12" />
          <rect x="12" y="46" width="48" height="22" rx="4" fill="#eaddd2" />
          <path
            d="M12 46h48v4.5c0 0-9 6.5-24 6.5s-24-6.5-24-6.5V46z"
            fill="#f2e7e1"
          />
          <rect x="18" y="28" width="36" height="16" rx="3" fill="#e8d6e2" />
          <path
            d="M18 28h36v3.5c0 0-7 5-18 5s-18-5-18-5V28z"
            fill="#fff"
          />
          <circle cx="36" cy="24" r="5" fill="#8d0ca2" />
          <path
            d="M36 19v-6M36 13c-1.5 0-2.5 1.2-2.5 2.5"
            stroke="#6a1f87"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle
            className="baking-loader-sparkle"
            cx="48"
            cy="34"
            r="2"
            fill="#6a1f87"
            opacity="0.7"
          />
          <circle
            className="baking-loader-sparkle baking-loader-sparkle--delay"
            cx="22"
            cy="54"
            r="1.5"
            fill="#8d0ca2"
            opacity="0.6"
          />
        </svg>
      </div>
      <p className="baking-loader-text font-display text-lg text-viola-primary">
        {message}
      </p>
    </div>
  );
}