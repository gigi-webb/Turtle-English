import { X, Check, CalendarCheck, Tag, Gamepad2, Sparkles } from "lucide-react";
import { WaveDivider } from "@/components/WaveDivider";
import { BubbleField, Starfish, Shell } from "@/components/OceanDecor";
import { shot1, shot2, shot3, shot4 } from "@/assets/platformShots";

const rows = [
  {
    icon: CalendarCheck,
    title: "Cam kết học phí",
    them: "Ép đóng trọn gói 2–3 tháng ngay từ đầu",
    us: "Đóng học phí theo từng tháng, nhẹ nhàng — dừng hay học tiếp đều linh hoạt",
  },
  {
    icon: Tag,
    title: "Mức học phí",
    them: "Giá thay đổi tuỳ gói, thường phải hỏi mới biết",
    us: "CHỈ 89.000đ/buổi (45 phút) cho lớp 1:4 học viên — riêng nhóm luyện thi chứng chỉ (Cambridge · IELTS · Duolingo) được giảm 25% học phí sau khi hoàn thành bài test đầu vào và nhận lộ trình cá nhân hoá",
  },
  {
    icon: Gamepad2,
    title: "Trải nghiệm học",
    them: "Ngồi nghe giảng một chiều, ít tương tác",
    us: "Nền tảng học online vui nhộn — nhiều hoạt động, mini-game để con áp dụng ngay kiến thức vừa học",
  },
];

export function Advantages() {
  return (
    <section className="relative overflow-hidden bg-turtle-ice/60 py-16 md:py-24">
      <WaveDivider fill="#ffffff" flip className="absolute inset-x-0 top-0 -translate-y-[1px]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/5 overflow-hidden opacity-30">
        <BubbleField count={4} />
      </div>
      <Shell color="#8B5CF6" className="pointer-events-none absolute left-[3%] top-[10%] hidden h-12 w-12 -rotate-6 opacity-40 lg:block" />
      <Starfish color="#FFD400" className="pointer-events-none absolute right-[4%] bottom-[12%] hidden h-10 w-10 rotate-12 opacity-40 lg:block" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-turtle-coral/10 px-4 py-1.5 font-body text-sm font-bold text-turtle-coral">
            <Sparkles size={16} /> Vì sao chọn Turtle English
          </span>
          <h2 className="font-heading mt-4 text-3xl font-semibold text-turtle-navy sm:text-4xl">
            Khác biệt so với các trung tâm Anh ngữ online khác
          </h2>
        </div>

        <div className="mt-12 overflow-hidden rounded-3xl border-2 border-turtle-ice bg-white shadow-lg">
          {/* header row */}
          <div className="grid grid-cols-[1.3fr_1fr_1fr] border-b-2 border-turtle-ice bg-turtle-navy text-white sm:grid-cols-[1.6fr_1fr_1fr]">
            <div className="p-4 font-heading text-sm font-semibold sm:p-5 sm:text-base">Tiêu chí</div>
            <div className="p-4 text-center font-heading text-sm font-semibold text-white/60 sm:p-5 sm:text-base">
              Trung tâm khác
            </div>
            <div className="p-4 text-center font-heading text-sm font-bold text-turtle-lime sm:p-5 sm:text-base">
              Turtle English
            </div>
          </div>

          {rows.map((r, i) => (
            <div
              key={r.title}
              className={`grid grid-cols-[1.3fr_1fr_1fr] sm:grid-cols-[1.6fr_1fr_1fr] ${
                i !== rows.length - 1 ? "border-b border-turtle-ice" : ""
              }`}
            >
              <div className="flex items-start gap-3 p-4 sm:p-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-turtle-ice text-turtle-cobalt">
                  <r.icon size={18} />
                </span>
                <div>
                  <p className="font-heading text-sm font-bold text-turtle-navy sm:text-base">{r.title}</p>
                  <p className="mt-0.5 font-body text-xs text-turtle-navy/50 sm:hidden">
                    Xem bảng so sánh bên cạnh
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-center justify-center gap-1.5 border-l border-turtle-ice bg-turtle-navy/[0.03] p-4 text-center sm:p-5">
                <X size={18} className="shrink-0 text-turtle-navy/30" />
                <p className="font-body text-xs text-turtle-navy/50 sm:text-sm">{r.them}</p>
              </div>
              <div className="flex flex-col items-center justify-center gap-1.5 border-l border-turtle-ice bg-turtle-lime/10 p-4 text-center sm:p-5">
                <Check size={18} className="shrink-0 text-turtle-cobalt" />
                <p className="font-body text-xs font-semibold text-turtle-navy sm:text-sm">{r.us}</p>
              </div>
            </div>
          ))}
        </div>

        {/* playful platform preview — illustrative, in our own brand style */}
        <div className="mt-10 grid grid-cols-1 items-center gap-8 rounded-3xl bg-white p-7 shadow-md md:grid-cols-2 md:p-10">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-turtle-sunshine/20 px-3 py-1 font-body text-xs font-bold text-turtle-navy">
              <Gamepad2 size={14} /> Học mà chơi, chơi mà học
            </span>
            <h3 className="font-heading mt-3 text-2xl font-semibold text-turtle-navy">
              Nền tảng học online vui nhộn, nhiều hoạt động tương tác
            </h3>
            <p className="mt-3 font-body text-turtle-navy/70">
              Mỗi buổi học xen kẽ video bài giảng, flashcard, mini-game và hoạt động nhóm nhỏ để con
              áp dụng ngay từ vựng, ngữ pháp vừa học — thay vì chỉ ngồi nghe một chiều như nhiều nền
              tảng online khác.
            </p>
          </div>

          <div className="mx-auto w-full max-w-sm">
            <div className="grid grid-cols-2 gap-3">
              {[
                { src: shot1, caption: "Luyện âm & đánh vần cùng trò chơi" },
                { src: shot3, caption: "Hội thoại tình huống sinh động" },
                { src: shot4, caption: "Tuỳ chỉnh avatar của riêng con" },
                { src: shot2, caption: "Điều khiển avatar, tương tác lớp học" },
              ].map((s, idx) => (
                <figure
                  key={idx}
                  className="overflow-hidden rounded-xl border-2 border-white bg-white shadow-md"
                >
                  <img src={s.src} alt={s.caption} className="aspect-video w-full object-cover" />
                  <figcaption className="px-2 py-1.5 font-body text-[11px] font-semibold leading-tight text-turtle-navy/70">
                    {s.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-3 text-center font-body text-xs text-turtle-navy/50">
              Hình ảnh thực tế từ nền tảng học online của Turtle English
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
