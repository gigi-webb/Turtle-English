import { useState } from "react";
import confetti from "canvas-confetti";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Turtle } from "@/components/Turtle";
import { PartyPopper, MessageCircle, Send } from "lucide-react";
import { WaveDivider } from "@/components/WaveDivider";
import { BubbleField, Fish, Seaweed, Coral } from "@/components/OceanDecor";

const TURTLE_CONFETTI_COLORS = ["#00C27A", "#00D4FF", "#FFD400", "#FF5C8A", "#1877F2"];

function fireCelebrationConfetti() {
  const duration = 2200;
  const end = Date.now() + duration;

  confetti({
    particleCount: 90,
    spread: 100,
    origin: { y: 0.6 },
    colors: TURTLE_CONFETTI_COLORS,
    startVelocity: 45,
  });

  (function frame() {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.65 },
      colors: TURTLE_CONFETTI_COLORS,
    });
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.65 },
      colors: TURTLE_CONFETTI_COLORS,
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}

export function CTASection() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="dang-ky" className="relative overflow-hidden bg-ocean-gradient py-16 md:py-24">
      <WaveDivider fill="#ffffff" flip className="absolute inset-x-0 top-0 -translate-y-[1px]" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-60">
        <span className="absolute left-[10%] top-[15%] h-4 w-4 rounded-full bg-white/30" />
        <span className="absolute right-[14%] top-[25%] h-6 w-6 rounded-full bg-white/20" />
        <span className="absolute left-[20%] bottom-[18%] h-5 w-5 rounded-full bg-white/20" />
      </div>

      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 overflow-hidden opacity-50">
        <BubbleField count={5} />
      </div>
      <Fish
        color="#FFD400"
        className="pointer-events-none absolute right-[5%] top-[20%] hidden h-6 w-10 -scale-x-100 animate-sway opacity-70 lg:block"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-20 opacity-70 sm:block">
        <Seaweed color="#00C27A" className="absolute -bottom-2 left-[3%] h-20 w-9 origin-bottom animate-sway" />
        <Coral color="#FF9FC2" className="absolute -bottom-2 right-[6%] h-16 w-16 opacity-80" />
      </div>

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 md:px-8 lg:grid-cols-[1fr_1.1fr]">
        <div className="text-center text-white lg:text-left">
          <Turtle className="mx-auto h-32 w-32 animate-float-slow drop-shadow-xl lg:mx-0 lg:h-36 lg:w-36" />
          <h2 className="font-heading mt-4 text-3xl font-semibold sm:text-4xl">
            Để con bắt đầu, chỉ cần 1 phút điền thông tin
          </h2>
          <p className="mt-3 font-body text-white/85">
            Turtle English liên hệ tư vấn lộ trình và sắp xếp buổi test trình độ miễn phí
            cho con trong vòng 24 giờ — mỗi lớp chỉ nhận 4 học viên nên hãy đăng ký sớm
            để chọn được khung giờ phù hợp.
          </p>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
          {submitted ? (
            <div className="flex flex-col items-center py-10 text-center">
              <PartyPopper className="h-12 w-12 text-turtle-sunshine" />
              <h3 className="font-heading mt-4 text-xl font-semibold text-turtle-navy">
                Cảm ơn bạn đã đăng ký!
              </h3>
              <p className="mt-2 max-w-md font-body text-sm text-turtle-navy/70">
                Chúng tôi đã nhận thông tin của bạn. Vì lượng đăng ký lớn, chúng tôi sẽ liên hệ lại
                trong vòng 24h tiếp theo. Nếu bạn cần liên hệ trực tiếp, vui lòng truy cập Facebook
                Messenger hoặc Zalo của trung tâm để được hỗ trợ ngay lập tức.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <a
                  href="https://www.facebook.com/profile.php?id=61598200746763&locale=vi_VN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tap-ripple interactive-pop inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#1877F2] to-[#00C6FF] px-6 font-body text-sm font-bold text-white shadow-lg shadow-[#1877F2]/40 ring-2 ring-[#1877F2]/20 transition-transform duration-150 hover:scale-105 hover:shadow-xl active:scale-95"
                >
                  <Send size={20} /> Facebook Messenger
                </a>
                <a
                  href="https://zalo.me/0777731347"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tap-ripple interactive-pop inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#00C27A] to-[#A3E635] px-6 font-body text-sm font-bold text-white shadow-lg shadow-[#00C27A]/40 ring-2 ring-[#00C27A]/20 transition-transform duration-150 hover:scale-105 hover:shadow-xl active:scale-95"
                >
                  <MessageCircle size={20} /> Zalo: 0777 731 347
                </a>
              </div>
            </div>
          ) : (
            <form
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
                fireCelebrationConfetti();
              }}
            >
              <div className="sm:col-span-2">
                <Label htmlFor="parent-name" className="font-body font-semibold text-turtle-navy">
                  Tên phụ huynh
                </Label>
                <Input id="parent-name" required placeholder="Nguyễn Văn A" className="mt-1.5 h-11 rounded-xl" />
              </div>
              <div>
                <Label htmlFor="phone" className="font-body font-semibold text-turtle-navy">
                  Số điện thoại
                </Label>
                <Input id="phone" required type="tel" placeholder="09xx xxx xxx" className="mt-1.5 h-11 rounded-xl" />
              </div>
              <div>
                <Label htmlFor="child-age" className="font-body font-semibold text-turtle-navy">
                  Độ tuổi của con
                </Label>
                <Input id="child-age" required placeholder="VD: 8 tuổi" className="mt-1.5 h-11 rounded-xl" />
              </div>
              <div className="sm:col-span-2">
                <Label className="font-body font-semibold text-turtle-navy">Quan tâm chương trình</Label>
                <Select>
                  <SelectTrigger className="mt-1.5 h-11 rounded-xl">
                    <SelectValue placeholder="Chọn chương trình" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="kids">Turtle Kids (giao tiếp)</SelectItem>
                    <SelectItem value="elementary">Toán / Tiếng Việt / Tiếng Anh tiểu học</SelectItem>
                    <SelectItem value="cambridge">Luyện thi Cambridge</SelectItem>
                    <SelectItem value="ielts">Luyện thi IELTS</SelectItem>
                    <SelectItem value="duolingo">Luyện thi Duolingo English Test</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                type="submit"
                className="tap-ripple mt-2 h-12 rounded-full bg-turtle-cobalt font-heading text-base transition-transform duration-150 hover:bg-turtle-cobalt-dark active:scale-95 sm:col-span-2"
              >
                Gửi đăng ký
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
