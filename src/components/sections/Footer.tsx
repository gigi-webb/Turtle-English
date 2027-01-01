import { Turtle } from "@/components/Turtle";
import { BrandWordmark } from "@/components/BrandWordmark";
import { MapPin, Phone, Mail } from "lucide-react";
import { BubbleField, Seaweed, Coral } from "@/components/OceanDecor";

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.25-1.5 1.55-1.5H16.7V3.7C16.4 3.65 15.4 3.56 14.24 3.56c-2.4 0-4.04 1.47-4.04 4.16V9.9H7.5V13h2.7v8h3.3Z" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M21.6 7.6a2.7 2.7 0 0 0-1.9-1.9C18 5.2 12 5.2 12 5.2s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.6 28.6 28.6 0 0 0 2 12a28.6 28.6 0 0 0 .4 4.4 2.7 2.7 0 0 0 1.9 1.9C6 18.8 12 18.8 12 18.8s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28.6 28.6 0 0 0 22 12a28.6 28.6 0 0 0-.4-4.4ZM10 15V9l5.2 3L10 15Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-turtle-navy py-12 text-white/80">
      {/* deep-sea floor: slow bubbles + swaying plants along the bottom */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/5 overflow-hidden opacity-30">
        <BubbleField count={4} />
      </div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/5 overflow-hidden opacity-30">
        <BubbleField count={4} />
      </div>
      <Seaweed color="#00794F" className="pointer-events-none absolute bottom-0 left-[3%] hidden h-24 w-10 origin-bottom animate-sway opacity-40 md:block" />
      <Seaweed color="#00A862" className="pointer-events-none absolute bottom-0 right-[8%] hidden h-20 w-9 origin-bottom animate-sway opacity-40 [animation-delay:0.8s] md:block" />
      <Coral color="#8B5CF6" className="pointer-events-none absolute bottom-0 right-[2%] hidden h-14 w-14 opacity-30 md:block" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 sm:grid-cols-2 md:px-8 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <Turtle className="h-11 w-11" />
            <BrandWordmark size="sm" onDark />
          </div>
          <p className="mt-3 font-body text-sm leading-relaxed text-white/60">
            Dive into Learning, Grow with Confidence. Trung tâm Anh ngữ đồng hành
            cùng con từng bước, từ từ mà chắc.
          </p>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-white">Chương trình</h4>
          <ul className="mt-3 space-y-2 font-body text-sm text-white/60">
            <li>Turtle Kids</li>
            <li>Toán · Tiếng Việt · Tiếng Anh tiểu học</li>
            <li>Luyện thi Cambridge</li>
            <li>Luyện thi IELTS</li>
            <li>Duolingo English Test</li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-white">Liên kết nhanh</h4>
          <ul className="mt-3 space-y-2 font-body text-sm text-white/60">
            <li><a href="#phuong-phap" className="hover:text-white">Phương pháp học</a></li>
            <li><a href="#trinh-do" className="hover:text-white">Trình độ</a></li>
            <li><a href="#hoc-phi" className="hover:text-white">Học phí</a></li>
            <li><a href="#danh-gia" className="hover:text-white">Đánh giá phụ huynh</a></li>
            <li><a href="#dang-ky" className="hover:text-white">Đăng ký test trình độ</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-white">Liên hệ</h4>
          <ul className="mt-3 space-y-3 font-body text-sm text-white/60">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-turtle-lime" />
              221 Nguyễn Văn Linh, Quận 7, TP. Hồ Chí Minh
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="shrink-0 text-turtle-lime" /> 0982 655 571
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="shrink-0 text-turtle-lime" /> vntr30.vnyouth@gmail.com
            </li>
          </ul>
          <div className="mt-4 flex gap-3">
            <a href="#" className="interactive-pop tap-ripple rounded-full bg-white/10 p-2.5 hover:bg-white/20" aria-label="Facebook">
              <FacebookIcon />
            </a>
            <a href="#" className="interactive-pop tap-ripple rounded-full bg-white/10 p-2.5 hover:bg-white/20" aria-label="Youtube">
              <YoutubeIcon />
            </a>
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-10 max-w-7xl border-t border-white/10 px-5 pt-6 text-center font-body text-xs text-white/40 md:px-8">
        © {new Date().getFullYear()} Turtle English. Mọi quyền được bảo lưu.
      </div>
    </footer>
  );
}
