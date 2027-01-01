import { GraduationCap, Users, CalendarClock, Smile } from "lucide-react";

const stats = [
  { icon: Users, value: "4 học viên", label: "mỗi lớp, không hơn" },
  { icon: GraduationCap, value: "Cambridge · IELTS", label: "Duolingo English Test" },
  { icon: CalendarClock, value: "Đóng theo tháng", label: "không ép học trước" },
  { icon: Smile, value: "Test đầu vào", label: "miễn phí, tư vấn lộ trình" },
];

export function TrustBar() {
  return (
    <section className="border-b border-turtle-ice bg-white py-7">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-5 px-5 sm:grid-cols-4 md:px-8">
        {stats.map((s) => (
          <div key={s.value} className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-turtle-ice text-turtle-cobalt">
              <s.icon size={20} />
            </span>
            <div>
              <p className="font-heading text-sm font-semibold leading-tight text-turtle-navy sm:text-base">
                {s.value}
              </p>
              <p className="font-body text-xs text-turtle-navy/55">{s.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
