type StarsProps = {
  rating: number;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizes = {
  sm: "h-3.5 w-3.5",
  md: "h-4 w-4",
  lg: "h-5 w-5",
};

export function Stars({ rating, size = "md", className = "" }: StarsProps) {
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.25 && rating - full < 0.75;
  const roundedUp = rating - full >= 0.75;
  const total = roundedUp ? full + 1 : full;

  return (
    <span
      className={`inline-flex items-center gap-0.5 text-amber-400 ${className}`}
      aria-label={`${rating.toFixed(1)} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i < total;
        const half = !filled && hasHalf && i === full;
        return (
          <svg
            key={i}
            className={sizes[size]}
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={`half-${i}`}>
                <stop offset="50%" stopColor="currentColor" />
                <stop offset="50%" stopColor="#d6d3d1" />
              </linearGradient>
            </defs>
            <path
              fill={half ? `url(#half-${i})` : filled ? "currentColor" : "#e7e5e4"}
              d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1.99 5.79L10 14.78l-5.2 2.73.99-5.79-4.21-4.1 5.82-.85L10 1.5z"
            />
          </svg>
        );
      })}
    </span>
  );
}
