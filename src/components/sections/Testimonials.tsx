import { Card } from "@/components/ui/card";
import { Star, Heart, Zap, Rocket, Waves, Sprout } from "lucide-react";
import { WaveDivider } from "@/components/WaveDivider";
import { BubbleField, Fish } from "@/components/OceanDecor";

const personality = [
  { icon: Heart, label: "Thân thiện" },
  { icon: Zap, label: "Vui tươi" },
  { icon: Rocket, label: "Khích lệ" },
  { icon: Waves, label: "Khám phá" },
  { icon: Sprout, label: "Đồng hành phát triển" },
];

const reviews = [
  {
    name: "Chị Minh Anh",
    role: "Phụ huynh bé Bắp, 7 tuổi",
    text: "Con hào hứng đi học vì lớp có trò chơi và hoạt động nhóm chứ không chỉ ngồi học thuộc. Phát âm của con tiến bộ rõ sau 2 tháng.",
  },
  {
    name: "Anh Quốc Huy",
    role: "Phụ huynh bé Rùa Con, 9 tuổi",
    text: "Thích nhất là đóng học phí theo tháng, không bị ép đóng cả khoá. Giáo viên theo sát và báo cáo tiến độ rất rõ ràng.",
  },
  {
    name: "Chị Phương Thảo",
    role: "Phụ huynh bé Sóc, lớp IELTS",
    text: "Sau bài test đầu vào, trung tâm tư vấn lộ trình rất cụ thể theo đúng mục tiêu điểm số của con, không học lan man.",
  },
];

export function Testimonials() {
  return (
    <section id="danh-gia" className="relative overflow-hidden bg-turtle-ice/60 py-16 md:py-24">
      <WaveDivider fill="#ffffff" flip className="absolute inset-x-0 top-0 -translate-y-[1px]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 overflow-hidden opacity-40">
        <BubbleField count={5} />
      </div>
      <Fish
        color="#FF5C8A"
        className="pointer-events-none absolute left-[5%] top-[18%] hidden h-6 w-10 animate-sway opacity-50 md:block"
      />
      <WaveDivider fill="#ffffff" className="absolute inset-x-0 bottom-0 translate-y-[1px]" />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-heading text-sm font-semibold uppercase tracking-wide text-turtle-cobalt">
            Phụ huynh nói gì
          </span>
          <h2 className="font-heading mt-2 text-3xl font-semibold text-turtle-navy sm:text-4xl">
            Tiến bộ thật, không phải lời quảng cáo
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <Card key={r.name} className="interactive-lift rounded-3xl border-2 border-turtle-ice bg-white p-6 shadow-none hover:border-turtle-cobalt/30 hover:shadow-lg">
              <div className="flex gap-0.5 text-turtle-sunshine">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="mt-4 font-body text-sm leading-relaxed text-turtle-navy/80">
                "{r.text}"
              </p>
              <div className="mt-5">
                <p className="font-heading text-sm font-semibold text-turtle-navy">{r.name}</p>
                <p className="font-body text-xs text-turtle-navy/50">{r.role}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-3 rounded-full bg-white px-6 py-4 shadow-sm">
          {personality.map((p) => (
            <span
              key={p.label}
              className="flex items-center gap-2 rounded-full bg-turtle-ice px-4 py-2 font-body text-sm font-bold text-turtle-navy"
            >
              <p.icon size={16} className="text-turtle-cobalt" />
              {p.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
