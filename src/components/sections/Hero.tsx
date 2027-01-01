import { Button } from "@/components/ui/button";
import { Turtle } from "@/components/Turtle";
import { WaveDivider } from "@/components/WaveDivider";
import { BubbleField, SunRays, Seaweed, Coral, Fish, Seafloor, Jellyfish, Starfish, Seahorse } from "@/components/OceanDecor";
import { Star, ShieldCheck, Users2, Clock3 } from "lucide-react";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-ocean-gradient pb-0 pt-10 md:pt-16"
    >
      {/* sun rays from the surface */}
      <SunRays className="pointer-events-none absolute inset-x-0 top-0 h-2/3 w-full opacity-60" />

      {/* rising bubbles across the whole scene */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 overflow-hidden opacity-70">
        <BubbleField count={6} />
      </div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 overflow-hidden lg:w-1/2">
        <BubbleField count={10} />
      </div>

      {/* swimming fish and other cute mini sea creatures, small and out of the way of the text/CTA */}
      <Fish
        color="#FFD400"
        className="pointer-events-none absolute left-[3%] top-[34%] h-6 w-10 animate-sway opacity-80 sm:h-7 sm:w-12"
      />
      <Fish
        color="#FF5C8A"
        className="pointer-events-none absolute right-[4%] top-[48%] h-5 w-9 -scale-x-100 animate-sway opacity-70 [animation-delay:1.4s] sm:h-6 sm:w-10"
      />
      <Fish
        color="#00D4FF"
        className="pointer-events-none absolute left-[16%] top-[58%] hidden h-5 w-8 animate-sway opacity-70 [animation-delay:0.8s] sm:block"
      />
      <Fish
        color="#A8FF00"
        className="pointer-events-none absolute right-[18%] top-[22%] hidden h-4 w-7 -scale-x-100 animate-sway opacity-60 [animation-delay:0.4s] md:block"
      />
      <Jellyfish
        color="#FFD4F0"
        className="pointer-events-none absolute left-[26%] top-[12%] hidden h-14 w-11 animate-float opacity-70 [animation-delay:0.5s] lg:block"
      />
      <Jellyfish
        color="#C4B5FD"
        className="pointer-events-none absolute right-[24%] top-[62%] hidden h-10 w-8 animate-float opacity-60 [animation-delay:1.1s] sm:block"
      />
      <Starfish
        color="#FFD400"
        className="pointer-events-none absolute left-[10%] top-[70%] hidden h-7 w-7 rotate-12 animate-bob opacity-70 sm:block"
      />
      <Seahorse
        color="#FF9FC2"
        className="pointer-events-none absolute right-[10%] top-[16%] hidden h-12 w-8 animate-sway opacity-75 [animation-delay:0.3s] md:block"
      />

      {/* seabed plants swaying along the bottom edge, behind the wave divider */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 overflow-hidden opacity-80 sm:h-36">
        <Seafloor className="absolute inset-x-0 bottom-0 h-full w-full" color="#004C9E" />
        <Seaweed color="#00C27A" className="absolute -bottom-2 left-[2%] h-24 w-10 origin-bottom animate-sway sm:h-32 sm:w-12" />
        <Seaweed color="#00A862" className="absolute -bottom-2 left-[9%] h-16 w-8 origin-bottom animate-sway [animation-delay:0.6s] sm:h-24" />
        <Coral color="#FF5C8A" className="absolute -bottom-2 right-[4%] hidden h-20 w-20 opacity-90 sm:block" />
        <Seaweed color="#00C27A" className="absolute -bottom-2 right-[14%] h-20 w-9 origin-bottom animate-sway [animation-delay:1s] sm:h-28" />
      </div>

      <Star className="pointer-events-none absolute left-[6%] top-[14%] hidden h-6 w-6 animate-bob text-turtle-sunshine/70 sm:block" fill="currentColor" />
      <Star className="pointer-events-none absolute right-[8%] top-[10%] hidden h-4 w-4 animate-bob text-white/50 [animation-delay:1.2s] sm:block" fill="currentColor" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 pb-16 md:px-8 md:pb-20 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 font-body text-sm font-bold text-white ring-1 ring-white/30">
            Giai đoạn vàng phát triển ngôn ngữ của con
          </span>

          <h1 className="font-heading mt-5 text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-[3.4rem]">
            Con tự tin nói tiếng Anh —
            <br className="hidden sm:block" />
            <span className="text-turtle-lime">học từ từ</span>, nhưng{" "}
            <span className="text-turtle-sunshine">chắc từng bước</span>
          </h1>

          <p className="mx-auto mt-5 max-w-lg font-body text-base text-white/90 sm:text-lg lg:mx-0">
            Turtle English kết hợp <strong className="font-bold text-white">lý thuyết bài bản</strong> với{" "}
            <strong className="font-bold text-white">hoạt động thực hành</strong> mỗi buổi học, trong lớp{" "}
            <strong className="font-bold text-white">chỉ 4 học viên</strong> để giáo viên kèm sát từng con —
            không học vẹt, không áp lực, chỉ tiến bộ thấy rõ.
          </p>

          <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
            <Button
              asChild
              size="lg"
              className="tap-ripple h-auto rounded-full bg-turtle-sunshine px-7 py-3.5 font-heading text-base text-turtle-navy shadow-[0_5px_0_0_#C99F00] transition-transform duration-150 hover:bg-turtle-sunshine/90 hover:shadow-[0_2px_0_0_#C99F00] hover:translate-y-[3px] active:translate-y-[5px] active:shadow-none"
            >
              <a href="#dang-ky">Nhận buổi học thử miễn phí</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="tap-ripple interactive-pop h-auto rounded-full border-2 border-white/60 bg-transparent px-7 py-3.5 font-heading text-base text-white hover:bg-white/10"
            >
              <a href="#hoc-phi">Xem bảng học phí</a>
            </Button>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 lg:justify-start">
            <span className="flex items-center gap-1.5 font-body text-sm font-semibold text-white/85">
              <Clock3 size={16} className="text-turtle-lime" /> 45 phút / buổi
            </span>
            <span className="flex items-center gap-1.5 font-body text-sm font-semibold text-white/85">
              <Users2 size={16} className="text-turtle-lime" /> Cố định 4 bạn / lớp
            </span>
            <span className="flex items-center gap-1.5 font-body text-sm font-semibold text-white/85">
              <ShieldCheck size={16} className="text-turtle-lime" /> Đóng học phí theo tháng
            </span>
          </div>
        </div>

        <div className="relative mx-auto flex max-w-xs justify-center sm:max-w-sm lg:max-w-md">
          <div className="absolute inset-0 -z-10 rounded-full bg-white/10 blur-3xl" />
          <Turtle className="w-full max-w-[230px] animate-float drop-shadow-2xl" />
        </div>
      </div>

      <WaveDivider fill="#ffffff" className="relative" />
    </section>
  );
}
