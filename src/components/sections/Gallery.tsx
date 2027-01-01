import { Camera, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { WaveDivider } from "@/components/WaveDivider";
import { BubbleField, Starfish, Shell } from "@/components/OceanDecor";
import { galleryShots } from "@/assets/galleryShots";

const baseline = [
  { src: galleryShots.shotA, caption: "Lớp học trực tiếp tại trung tâm" },
  { src: galleryShots.shotB, caption: "Bé luyện nói cùng giáo viên 1:1" },
  { src: galleryShots.shotC, caption: "Buổi học thử miễn phí" },
  { src: galleryShots.shotD, caption: "Hoạt động nhóm, trò chơi tiếng Anh" },
];
// Duplicate the set so the auto-scroll can loop seamlessly without a visible jump.
const photos = [...baseline, ...baseline];

export function Gallery() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  const scrollByCard = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    setPaused(true);
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
    window.setTimeout(() => setPaused(false), 2500);
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    let raf: number;
    const speed = 0.6; // px per frame, ~36px/s

    const tick = () => {
      if (!paused) {
        el.scrollLeft += speed;
        // Once we've scrolled past the first full set, snap back to the equivalent
        // spot at the start so the loop reads as continuous.
        const halfway = el.scrollWidth / 2;
        if (el.scrollLeft >= halfway) {
          el.scrollLeft -= halfway;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paused]);

  return (
    <section id="hinh-anh" className="relative overflow-hidden bg-white py-16 md:py-24">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/5 overflow-hidden opacity-30">
        <BubbleField count={4} />
      </div>
      <Shell className="pointer-events-none absolute right-[4%] top-[8%] hidden h-14 w-14 opacity-50 lg:block" color="#00D4FF" />
      <Starfish className="pointer-events-none absolute bottom-[10%] left-[6%] hidden h-10 w-10 -rotate-12 opacity-50 lg:block" color="#FF5C8A" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-turtle-ice px-4 py-1.5 font-body text-sm font-bold text-turtle-cobalt">
            <Camera size={16} /> Khoảnh khắc thực tế
          </span>
          <h2 className="font-heading mt-4 text-3xl font-semibold text-turtle-navy md:text-4xl">
            Hình ảnh từ lớp học của Turtle English
          </h2>
          <p className="mx-auto mt-3 max-w-2xl font-body text-turtle-navy/70">
            Phụ huynh có thể ghé thăm trung tâm hoặc tham gia buổi học thử để tận mắt chứng kiến con học
            tập và tiến bộ mỗi ngày.
          </p>
        </div>

        <div className="relative mt-10">
          <div
            ref={trackRef}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onTouchStart={() => setPaused(true)}
            onTouchEnd={() => setPaused(false)}
            className="scrollbar-none flex gap-6 overflow-x-auto pb-4"
            style={{ scrollbarWidth: "none" }}
          >
            {photos.map((p, i) => (
              <figure
                key={i}
                data-card
                className="group relative w-[78%] flex-none overflow-hidden rounded-2xl border-4 border-white bg-white shadow-lg sm:w-[55%] md:w-[42%] lg:w-[31%]"
              >
                <div className="flex w-full items-center justify-center overflow-hidden rounded-xl bg-turtle-ice">
                  <img
                    src={p.src}
                    alt={p.caption}
                    className="w-full object-contain"
                    draggable={false}
                  />
                </div>
                <figcaption className="mt-2 px-2 pb-2 text-center font-body text-xs font-semibold text-turtle-navy/80 sm:text-sm">
                  {p.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Ảnh trước"
            className="tap-ripple absolute left-0 top-[42%] hidden -translate-y-1/2 -translate-x-3 items-center justify-center rounded-full border-2 border-turtle-ice bg-white p-2 text-turtle-cobalt shadow-md transition hover:scale-110 hover:bg-turtle-ice active:scale-90 sm:flex"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Ảnh tiếp theo"
            className="tap-ripple absolute right-0 top-[42%] hidden -translate-y-1/2 translate-x-3 items-center justify-center rounded-full border-2 border-turtle-ice bg-white p-2 text-turtle-cobalt shadow-md transition hover:scale-110 hover:bg-turtle-ice active:scale-90 sm:flex"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <p className="mt-3 text-center font-body text-xs text-turtle-navy/40 sm:hidden">
          Vuốt ngang để xem thêm ảnh →
        </p>
      </div>

      <WaveDivider fill="#E8F2FF" className="absolute inset-x-0 bottom-0 translate-y-[1px]" />
    </section>
  );
}
