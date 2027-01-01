import { Button } from "@/components/ui/button";
import { Check, Users, Clock, CalendarCheck, Flame, ArrowRight } from "lucide-react";
import { CountdownTimer } from "@/components/CountdownTimer";
import { Starfish, Shell, BubbleField } from "@/components/OceanDecor";

const PROMO_DEADLINE = new Date("2027-01-15T23:59:59+07:00");

export function Pricing() {
  return (
    <section id="hoc-phi" className="relative overflow-hidden bg-white py-16 md:py-24">
      <Shell color="#A8FF00" className="pointer-events-none absolute left-[2%] top-[6%] hidden h-10 w-14 rotate-6 opacity-40 lg:block" />
      <Starfish color="#8B5CF6" className="pointer-events-none absolute right-[3%] bottom-[8%] hidden h-10 w-10 -rotate-12 opacity-40 lg:block" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 overflow-hidden opacity-25">
        <BubbleField count={4} />
      </div>
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-heading text-sm font-semibold uppercase tracking-wide text-turtle-cobalt">
            Học phí minh bạch
          </span>
          <h2 className="font-heading mt-2 text-3xl font-semibold text-turtle-navy sm:text-4xl">
            Không phí ẩn, không ép đóng trọn khoá
          </h2>
          <p className="mt-4 font-body text-turtle-navy/70">
            Ba mẹ chủ động chọn số buổi học mỗi tháng theo ngân sách và lịch của gia đình —
            dừng, đổi lịch hay học tiếp đều linh hoạt, không ràng buộc dài hạn.
          </p>
          <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-turtle-coral/10 px-4 py-1.5 font-body text-sm font-bold text-turtle-coral">
            <Flame size={16} /> Ưu đãi đăng ký sớm — chỉ áp dụng trong thời gian có hạn
          </span>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-2">
          {/* standard classes */}
          <div className="relative overflow-hidden rounded-3xl border-2 border-turtle-lime bg-turtle-lime/10 p-8">
            <span className="rounded-full bg-turtle-lime px-3 py-1 font-heading text-xs font-bold text-turtle-navy">
              Phổ biến nhất
            </span>
            <h3 className="font-heading mt-4 text-2xl font-semibold text-turtle-navy">
              Lớp nhóm tiêu chuẩn — mọi trình độ
            </h3>
            <p className="mt-1 font-body text-sm text-turtle-navy/70">
              Kids · Cambridge · IELTS · Duolingo English Test
            </p>

            <div className="mt-6 flex flex-wrap items-end gap-x-3 gap-y-1">
              <span className="font-body text-xl font-semibold text-turtle-navy/40 line-through">
                159.000đ
              </span>
              <span className="font-heading text-5xl font-bold text-turtle-cobalt">89.000đ</span>
              <span className="pb-1 font-body font-semibold text-turtle-navy/60">/ học viên / buổi</span>
            </div>
            <p className="mt-1 font-body text-xs font-semibold text-turtle-coral">
              Giá ưu đãi đăng ký ngay — số lượng có hạn mỗi lớp
            </p>

            <div className="mt-5 rounded-2xl border-2 border-dashed border-turtle-coral/40 bg-white/70 p-4">
              <p className="font-heading text-xs font-bold uppercase tracking-wide text-turtle-coral">
                ⏳ Ưu đãi kết thúc sau
              </p>
              <CountdownTimer targetDate={PROMO_DEADLINE} className="mt-2" />
            </div>

            <ul className="mt-6 space-y-3 font-body text-sm text-turtle-navy/80">
              <li className="flex items-center gap-2.5">
                <Clock size={18} className="shrink-0 text-turtle-cobalt" /> 45 phút mỗi buổi học
              </li>
              <li className="flex items-center gap-2.5">
                <Users size={18} className="shrink-0 text-turtle-cobalt" /> Lớp nhóm cố định 4 học viên
              </li>
              <li className="flex items-center gap-2.5">
                <CalendarCheck size={18} className="shrink-0 text-turtle-cobalt" /> Đóng học phí theo tháng, tự chọn số buổi
              </li>
              <li className="flex items-center gap-2.5">
                <Check size={18} className="shrink-0 text-turtle-cobalt" /> Không yêu cầu đóng trước nhiều tháng
              </li>
              <li className="flex items-center gap-2.5">
                <Check size={18} className="shrink-0 text-turtle-cobalt" /> Đồng giá cho mọi trình độ — Kids, Cambridge, IELTS, Duolingo
              </li>
            </ul>

            <Button
              asChild
              className="group tap-ripple mt-7 h-auto w-full animate-gentle-bounce rounded-full bg-turtle-sunshine py-5 font-heading text-lg font-bold text-turtle-navy shadow-[0_6px_0_0_#C99F00] transition-transform duration-150 hover:bg-turtle-sunshine/90 hover:shadow-[0_3px_0_0_#C99F00] active:translate-y-[5px] active:shadow-none"
            >
              <a href="#dang-ky" className="flex items-center justify-center gap-2">
                Giữ ưu đãi — Đăng ký ngay
                <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <p className="mt-2 text-center font-body text-xs text-turtle-navy/50">
              Không mất phí — chỉ mất 1 phút để giữ chỗ
            </p>
          </div>

          {/* certificate track */}
          <div className="relative overflow-hidden rounded-3xl border-2 border-turtle-purple/30 bg-turtle-purple/5 p-8">
            <span className="rounded-full bg-turtle-purple px-3 py-1 font-heading text-xs font-bold text-white">
              Lộ trình cá nhân hoá
            </span>
            <h3 className="font-heading mt-4 text-2xl font-semibold text-turtle-navy">
              Luyện thi chứng chỉ
            </h3>
            <p className="mt-1 font-body text-sm text-turtle-navy/70">
              Cambridge · IELTS · Duolingo English Test
            </p>

            <div className="mt-6 flex flex-wrap items-end gap-x-3 gap-y-1">
              <span className="font-body text-xl font-semibold text-turtle-navy/40 line-through">
                159.000đ
              </span>
              <span className="font-heading text-5xl font-bold text-turtle-purple">119.000đ</span>
              <span className="pb-1 font-body font-semibold text-turtle-navy/60">/ học viên / buổi</span>
            </div>
            <p className="mt-1 font-body text-xs font-semibold text-turtle-coral">
              Giảm 25% học phí sau khi hoàn thành bài test đầu vào
            </p>
            <p className="mt-1 font-body text-sm text-turtle-navy/60">
              Lộ trình học được cá nhân hoá theo kết quả test trình độ đầu vào
            </p>

            <ul className="mt-6 space-y-3 font-body text-sm text-turtle-navy/80">
              <li className="flex items-center gap-2.5">
                <Check size={18} className="shrink-0 text-turtle-purple" /> Test trình độ đầu vào miễn phí
              </li>
              <li className="flex items-center gap-2.5">
                <Users size={18} className="shrink-0 text-turtle-purple" /> Lớp nhóm cố định 4 học viên, 45 phút/buổi
              </li>
              <li className="flex items-center gap-2.5">
                <Check size={18} className="shrink-0 text-turtle-purple" /> Giáo viên theo sát mục tiêu điểm số của con
              </li>
              <li className="flex items-center gap-2.5">
                <CalendarCheck size={18} className="shrink-0 text-turtle-purple" /> Đóng học phí linh hoạt theo tháng
              </li>
            </ul>

            <Button
              asChild
              variant="outline"
              className="interactive-pop tap-ripple mt-7 w-full rounded-full border-2 border-turtle-purple py-6 font-heading text-base text-turtle-purple hover:bg-turtle-purple hover:text-white"
            >
              <a href="#dang-ky">Đặt lịch test trình độ</a>
            </Button>
          </div>
        </div>

        <p className="mx-auto mt-8 max-w-2xl text-center font-body text-sm text-turtle-navy/50">
          * Bảng giá áp dụng cho học viên mới, có thể thay đổi theo chương trình ưu đãi từng thời điểm.
          Vui lòng liên hệ để được tư vấn chi tiết.
        </p>
      </div>
    </section>
  );
}
