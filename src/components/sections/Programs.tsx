import { Badge } from "@/components/ui/badge";
import { Baby, GraduationCap, Globe2, Award } from "lucide-react";
import { WaveDivider } from "@/components/WaveDivider";
import { BubbleField, Fish } from "@/components/OceanDecor";

const programs = [
  {
    icon: Baby,
    name: "Turtle Kids",
    age: "4 – 10 tuổi",
    color: "border-turtle-coral",
    chip: "bg-turtle-coral",
    desc: "Làm quen tiếng Anh qua bài hát, trò chơi và câu chuyện — xây nền phát âm & phản xạ nghe nói tự nhiên.",
  },
  {
    icon: GraduationCap,
    name: "Cambridge",
    age: "Starters – KET/PET",
    color: "border-turtle-cobalt",
    chip: "bg-turtle-cobalt",
    desc: "Luyện thi chứng chỉ Cambridge theo 4 kỹ năng, bám sát cấu trúc đề thi thật.",
  },
  {
    icon: Award,
    name: "IELTS",
    age: "Mọi lứa tuổi",
    color: "border-turtle-purple",
    chip: "bg-turtle-purple",
    desc: "Xây chiến lược làm bài, mở rộng vốn từ học thuật, luyện đề theo lộ trình cá nhân.",
  },
  {
    icon: Globe2,
    name: "Duolingo English Test",
    age: "Mọi lứa tuổi",
    color: "border-turtle-sky",
    chip: "bg-turtle-sky",
    desc: "Làm quen định dạng thi trên máy tính, luyện phản xạ nhanh để đạt điểm mục tiêu.",
  },
];

export function Programs() {
  return (
    <section id="trinh-do" className="relative overflow-hidden bg-turtle-ice py-16 md:py-24">
      <WaveDivider fill="#ffffff" flip className="absolute inset-x-0 top-0 -translate-y-[1px]" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 overflow-hidden opacity-40">
        <BubbleField count={5} />
      </div>
      <Fish
        color="#0057FF"
        className="pointer-events-none absolute right-[6%] top-[12%] hidden h-6 w-10 -scale-x-100 animate-sway opacity-50 md:block"
      />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-heading text-sm font-semibold uppercase tracking-wide text-turtle-cobalt">
            Lộ trình học
          </span>
          <h2 className="font-heading mt-2 text-3xl font-semibold text-turtle-navy sm:text-4xl">
            Đúng trình độ, đúng mục tiêu — không học lan man
          </h2>
          <p className="mt-4 font-body text-turtle-navy/70">
            Mỗi bạn nhỏ xuất phát từ một điểm khác nhau. Sau bài test đầu vào miễn phí,
            Turtle English xây lộ trình riêng bám sát đúng năng lực và mục tiêu của con —
            không học thừa, không bỏ sót.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((p) => (
            <div
              key={p.name}
              className={`group interactive-lift rounded-3xl border-2 bg-white p-6 ${p.color} shadow-sm hover:shadow-xl`}
            >
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${p.chip} text-white transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:rotate-3`}>
                <p.icon size={22} />
              </div>
              <h3 className="font-heading mt-4 text-xl font-semibold text-turtle-navy">
                {p.name}
              </h3>
              <Badge variant="secondary" className="mt-1 rounded-full bg-turtle-ice font-body text-xs font-bold text-turtle-navy/70">
                {p.age}
              </Badge>
              <p className="mt-3 font-body text-sm leading-relaxed text-turtle-navy/70">
                {p.desc}
              </p>
            </div>
          ))}
        </div>

        {/* elementary school subjects */}
        <div className="mt-14 rounded-3xl bg-white p-7 shadow-sm md:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <span className="font-heading text-sm font-semibold uppercase tracking-wide text-turtle-cobalt">
                Lớp tiểu học
              </span>
              <h3 className="font-heading mt-1 text-2xl font-semibold text-turtle-navy">
                Toán · Tiếng Việt · Tiếng Anh
              </h3>
              <p className="mt-2 font-body text-turtle-navy/70">
                Kèm sát chương trình trên lớp, giúp con củng cố kiến thức nền tảng với
                nhóm học nhỏ, đồng giá cho cả 3 môn.
              </p>
            </div>
            <div className="flex flex-col items-center rounded-2xl bg-turtle-sunshine/20 px-8 py-5 text-center">
              <p className="font-body text-sm font-semibold text-turtle-navy/40 line-through">159.000đ</p>
              <p className="font-heading text-3xl font-bold text-turtle-cobalt">89.000đ</p>
              <p className="font-body text-sm font-semibold text-turtle-navy/70">/ buổi · 45 phút</p>
              <p className="mt-1 font-body text-[11px] font-bold text-turtle-coral">Ưu đãi có hạn</p>
            </div>
          </div>
        </div>
      </div>
      <WaveDivider fill="#ffffff" className="absolute inset-x-0 bottom-0 translate-y-[1px]" />
    </section>
  );
}
