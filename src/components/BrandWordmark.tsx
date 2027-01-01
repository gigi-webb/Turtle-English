type BrandWordmarkProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
  /** Set true when placed on a dark background */
  onDark?: boolean;
};

const sizes = {
  sm: "text-xl md:text-2xl",
  md: "text-2xl md:text-3xl",
  lg: "text-3xl md:text-5xl",
};

// Friendly-but-credible wordmark: two confident brand colors (not a rainbow
// of individual letters) plus one small playful accent swoosh underneath —
// colorful enough for a kids' brand, controlled enough to read as a real
// institute rather than a novelty sticker logo.
export function BrandWordmark({ className = "", size = "md", onDark = false }: BrandWordmarkProps) {
  const turtleColor = onDark ? "#FFFFFF" : "#0057FF";

  return (
    <span className={`inline-flex flex-col ${className}`}>
      <span
        className={`inline-flex items-baseline whitespace-nowrap font-heading font-bold leading-none tracking-tight ${sizes[size]}`}
      >
        <span style={{ color: turtleColor }}>Turtle</span>
        <span className="ml-[0.2em] text-turtle-coral">English</span>
      </span>
      <svg
        viewBox="0 0 100 8"
        className="mt-1 h-[5px] w-full"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,5 Q12,0 25,5 T50,5 T75,5 T100,5"
          fill="none"
          stroke={onDark ? "#FFD400" : "#FFD400"}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
