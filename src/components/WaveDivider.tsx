type WaveDividerProps = {
  fill?: string;
  flip?: boolean;
  className?: string;
};

export function WaveDivider({ fill = "#ffffff", flip = false, className = "" }: WaveDividerProps) {
  return (
    <svg
      viewBox="0 0 1440 120"
      className={`wave-divider ${flip ? "rotate-180" : ""} ${className}`}
      preserveAspectRatio="none"
    >
      <path
        d="M0,64 C180,110 360,10 540,40 C720,70 900,112 1080,88 C1260,64 1350,40 1440,48 L1440,120 L0,120 Z"
        fill={fill}
      />
    </svg>
  );
}
