import { useEffect, useState } from "react";

type CountdownTimerProps = {
  targetDate: Date;
  className?: string;
  variant?: "light" | "dark";
};

function getTimeLeft(target: Date) {
  const diff = Math.max(0, target.getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export function CountdownTimer({ targetDate, className = "", variant = "light" }: CountdownTimerProps) {
  const [time, setTime] = useState(() => getTimeLeft(targetDate));

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft(targetDate)), 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  const units = [
    { label: "Ngày", value: time.days },
    { label: "Giờ", value: time.hours },
    { label: "Phút", value: time.minutes },
    { label: "Giây", value: time.seconds },
  ];

  const boxStyle =
    variant === "dark"
      ? "bg-turtle-navy text-white"
      : "bg-white text-turtle-navy ring-1 ring-turtle-ice";

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {units.map((u, i) => (
        <div key={u.label} className="flex items-center gap-2">
          <div className={`flex min-w-[48px] flex-col items-center rounded-xl px-2.5 py-1.5 shadow-sm ${boxStyle}`}>
            <span className="font-heading text-lg font-bold leading-none tabular-nums">
              {String(u.value).padStart(2, "0")}
            </span>
            <span className="mt-0.5 font-body text-[10px] font-semibold uppercase tracking-wide opacity-70">
              {u.label}
            </span>
          </div>
          {i < units.length - 1 && (
            <span className="font-heading text-lg font-bold opacity-40">:</span>
          )}
        </div>
      ))}
    </div>
  );
}
