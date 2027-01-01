import { useEffect, useRef, useState } from "react";
import { Turtle } from "@/components/Turtle";
import { X } from "lucide-react";

const sectionMessages: Record<string, string> = {
  top: "Chào bạn! Mình là Rùa của Turtle English 🐢",
  "phuong-phap": "Học mà chơi, chơi mà học nè!",
  "trinh-do": "Chọn đúng lộ trình hợp với bé nhé!",
  "hoc-phi": "Học phí rõ ràng, không lo phát sinh!",
  "danh-gia": "Nhiều ba mẹ đã tin tưởng tụi mình rồi đó!",
  "dang-ky": "Đăng ký ngay để được test miễn phí nha!",
};

export function FloatingMascot() {
  const [activeId, setActiveId] = useState("top");
  const [bubbleOpen, setBubbleOpen] = useState(true);
  const [dismissed, setDismissed] = useState(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const ids = Object.keys(sectionMessages);
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const best = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (best?.target.id) {
          setActiveId((prev) => {
            if (prev !== best.target.id) {
              setBubbleOpen(true);
              if (hideTimer.current) clearTimeout(hideTimer.current);
              hideTimer.current = setTimeout(() => setBubbleOpen(false), 4200);
            }
            return best.target.id;
          });
        }
      },
      { threshold: [0.25, 0.5, 0.75] }
    );

    els.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, []);

  if (dismissed) {
    return (
      <button
        onClick={() => setDismissed(false)}
        aria-label="Hiện lại trợ lý Rùa"
        className="fixed bottom-4 right-4 z-40 rounded-full bg-white p-1.5 shadow-lg ring-1 ring-turtle-ice sm:bottom-6 sm:right-6"
      >
        <Turtle className="h-9 w-9" />
      </button>
    );
  }

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2 sm:bottom-6 sm:right-6">
      {bubbleOpen && (
        <div className="pointer-events-auto relative max-w-[210px] animate-pop-in rounded-2xl rounded-br-sm bg-white px-4 py-2.5 font-body text-sm font-semibold leading-snug text-turtle-navy shadow-lg ring-1 ring-turtle-ice">
          {sectionMessages[activeId]}
        </div>
      )}

      <div className="group pointer-events-auto relative">
        <button
          onClick={() => setBubbleOpen((v) => !v)}
          aria-label="Trợ lý Rùa"
          className="block transition-transform duration-150 active:scale-90"
        >
          <Turtle className="h-20 w-20 animate-bob drop-shadow-xl transition-transform group-hover:scale-110 sm:h-24 sm:w-24" />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setDismissed(true);
          }}
          aria-label="Ẩn trợ lý"
          className="absolute -top-1 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-turtle-navy/70 text-white opacity-0 transition-opacity hover:bg-turtle-navy group-hover:opacity-100"
        >
          <X size={12} />
        </button>
      </div>
    </div>
  );
}
