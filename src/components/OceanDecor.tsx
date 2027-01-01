type SeaweedProps = {
  className?: string;
  color?: string;
};

export function Seaweed({ className = "", color = "#00A862" }: SeaweedProps) {
  return (
    <svg viewBox="0 0 60 140" className={className} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M30 140 C10 110 50 90 28 62 C6 38 46 20 30 0"
        stroke={color}
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function Coral({ className = "", color = "#FF5C8A" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 100 90" className={className} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M50 90 V55 M50 55 C40 55 34 44 40 34 M50 55 C60 55 66 44 60 34 M50 40 C50 24 56 16 50 2 M28 70 C20 70 16 60 22 52"
        stroke={color}
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function Starfish({ className = "", color = "#FFD400" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M50 2 C54 24 60 34 86 38 C64 48 60 58 68 84 C50 68 48 68 32 84 C40 58 36 48 14 38 C40 34 46 24 50 2 Z"
        fill={color}
      />
      <circle cx="42" cy="40" r="3" fill="#0F1B3D" opacity="0.25" />
      <circle cx="58" cy="46" r="2.5" fill="#0F1B3D" opacity="0.25" />
      <circle cx="48" cy="56" r="2.5" fill="#0F1B3D" opacity="0.25" />
    </svg>
  );
}

export function Shell({ className = "", color = "#FF9FC2" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 100 70" className={className} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M50 2 C78 2 96 36 88 60 C80 50 66 46 50 46 C34 46 20 50 12 60 C4 36 22 2 50 2 Z"
        fill={color}
      />
      <g stroke="#fff" strokeWidth="2.5" opacity="0.55" strokeLinecap="round">
        <path d="M50 8 L50 46" />
        <path d="M36 12 L42 46" />
        <path d="M64 12 L58 46" />
        <path d="M24 22 L32 48" />
        <path d="M76 22 L68 48" />
      </g>
    </svg>
  );
}

export function Jellyfish({ className = "", color = "#8B5CF6" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 80 100" className={className} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M10 40 C10 18 24 4 40 4 C56 4 70 18 70 40 C70 46 60 46 60 40 C60 46 50 46 50 40 C50 46 40 46 40 40 C40 46 30 46 30 40 C30 46 20 46 20 40 C20 46 10 46 10 40 Z"
        fill={color}
        opacity="0.85"
      />
      <g stroke={color} strokeWidth="4" strokeLinecap="round" opacity="0.6">
        <path d="M20 50 C16 64 24 72 20 86" />
        <path d="M36 50 C33 66 41 74 37 92" />
        <path d="M52 50 C49 64 57 72 53 86" />
      </g>
    </svg>
  );
}

export function Anchor({ className = "", color = "#0057FF" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 60 80" className={className} xmlns="http://www.w3.org/2000/svg">
      <g stroke={color} strokeWidth="6" strokeLinecap="round" fill="none">
        <circle cx="30" cy="10" r="7" />
        <path d="M30 18 L30 68" />
        <path d="M12 32 L48 32" />
        <path d="M8 56 C8 70 20 74 30 74 C40 74 52 70 52 56" />
      </g>
    </svg>
  );
}

export function Fish({ className = "", color = "#FFD400" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 80 46" className={className} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M4 23 C16 6 44 4 60 14 C68 8 76 8 76 14 C76 18 72 20 70 21 C72 22 76 24 76 28 C76 34 68 34 60 28 C44 40 16 38 4 23 Z"
        fill={color}
        opacity="0.85"
      />
      <path d="M8 23 L22 15 L22 31 Z" fill={color} opacity="0.6" />
      <circle cx="54" cy="18" r="2.3" fill="#0F1B3D" opacity="0.7" />
    </svg>
  );
}

export function Seahorse({ className = "", color = "#FF9FC2" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 50 80" className={className} xmlns="http://www.w3.org/2000/svg">
      <path
        d="M26 4 C34 4 38 10 37 17 C36 23 30 25 31 31 C32 36 40 36 40 44 C40 52 32 54 27 50 C27 54 30 58 27 62 C24 66 17 65 15 60 C11 62 5 60 5 53 C5 47 10 45 14 47 C13 41 16 37 21 37 C18 34 17 29 20 25 C16 24 14 20 16 16 C18 11 22 4 26 4 Z"
        fill={color}
        opacity="0.9"
      />
      <circle cx="29" cy="12" r="2" fill="#0F1B3D" opacity="0.7" />
      <path d="M31 19 L36 18 M30 23 L35 23.5 M29 27 L34 28" stroke="#0F1B3D" strokeWidth="1.5" opacity="0.4" strokeLinecap="round" />
    </svg>
  );
}

export function Seafloor({ className = "", color = "#00A862" }: { className?: string; color?: string }) {
  return (
    <svg
      viewBox="0 0 1440 90"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <path
        d="M0,90 L0,50 C120,70 220,30 340,48 C460,66 540,20 660,42 C780,64 860,24 980,46 C1100,68 1200,30 1320,50 C1380,58 1410,60 1440,55 L1440,90 Z"
        fill={color}
      />
    </svg>
  );
}

export function BubbleField({ count = 10 }: { count?: number }) {
  const bubbles = Array.from({ length: count });
  return (
    <>
      {bubbles.map((_, i) => {
        const size = 6 + ((i * 7) % 18);
        const left = (i * 97) % 100;
        const delay = (i % 6) * 0.8;
        const duration = 4 + (i % 5);
        return (
          <span
            key={i}
            className="absolute bottom-0 rounded-full bg-white/50 animate-bubble-rise"
            style={{
              left: `${left}%`,
              width: size,
              height: size,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
            }}
          />
        );
      })}
    </>
  );
}

export function SunRays({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 400"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="rayFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g fill="url(#rayFade)">
        <polygon points="400,-20 167,400 287,400" />
        <polygon points="400,-20 348,400 452,400" />
        <polygon points="400,-20 513,400 633,400" />
      </g>
    </svg>
  );
}
