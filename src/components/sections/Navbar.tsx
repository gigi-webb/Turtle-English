import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Turtle } from "@/components/Turtle";
import { BrandWordmark } from "@/components/BrandWordmark";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Phương pháp", href: "#phuong-phap" },
  { label: "Trình độ", href: "#trinh-do" },
  { label: "Học phí", href: "#hoc-phi" },
  { label: "Phụ huynh nói gì", href: "#danh-gia" },
  { label: "Liên hệ", href: "#dang-ky" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-turtle-ice bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-8">
        <a href="#top" className="flex items-center gap-2">
          <Turtle className="h-12 w-12 md:h-14 md:w-14" />
          <BrandWordmark size="sm" />
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative font-body text-[15px] font-semibold text-turtle-navy/70 transition-colors hover:text-turtle-cobalt after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-turtle-cobalt after:transition-all after:duration-300 hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button
            asChild
            className="tap-ripple rounded-full bg-turtle-sunshine px-6 font-heading text-turtle-navy shadow-[0_4px_0_0_#C99F00] transition-transform duration-150 hover:bg-turtle-sunshine/90 hover:shadow-[0_2px_0_0_#C99F00] hover:translate-y-[2px] active:translate-y-[4px] active:shadow-none"
          >
            <a href="#dang-ky">Nhận buổi học thử</a>
          </Button>
        </div>

        <button
          className="interactive-pop tap-ripple rounded-full p-2 text-turtle-cobalt lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Mở menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-turtle-ice bg-white px-5 pb-5 pt-2 lg:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 font-body font-semibold text-turtle-navy/80 hover:bg-turtle-ice"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <Button
            asChild
            className="mt-3 w-full rounded-full bg-turtle-sunshine font-heading text-turtle-navy hover:bg-turtle-sunshine/90"
          >
            <a href="#dang-ky" onClick={() => setOpen(false)}>
              Nhận buổi học thử
            </a>
          </Button>
        </div>
      )}
    </header>
  );
}
