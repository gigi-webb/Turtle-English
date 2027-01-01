import { Card } from "@/components/ui/card";
import { Puzzle, Drama, Mic2, Users, Gamepad2, BookOpenCheck } from "lucide-react";
import { Starfish, Shell, Fish } from "@/components/OceanDecor";

const items = [
  {
    icon: BookOpenCheck,
    color: "bg-turtle-cobalt",
    title: "Học lý thuyết bài bản",
    desc: "Ngữ pháp, từ vựng, phát âm theo giáo trình chuẩn quốc tế, chia nhỏ theo từng trình độ.",
  },
  {
    icon: Drama,
    color: "bg-turtle-coral",
    title: "Đóng vai & kể chuyện",
    desc: "Nhập vai tình huống thực tế, kể chuyện bằng tiếng Anh để phản xạ nói tự nhiên.",
  },
  {
    icon: Gamepad2,
    color: "bg-turtle-sunshine",
    title: "Trò chơi ngôn ngữ",
    desc: "Board game, flashcard, mini-game tương tác giúp con ghi nhớ từ vựng không gượng ép.",
  },
  {
    icon: Mic2,
    color: "bg-turtle-purple",
    title: "Dự án thuyết trình",
    desc: "Thực hành thuyết trình, làm việc nhóm nhỏ để rèn sự tự tin khi nói trước đám đông.",
  },
  {
    icon: Puzzle,
    color: "bg-turtle-sky",
    title: "Bài tập thực hành",
    desc: "Luyện tập dạng đề theo lộ trình Cambridge, IELTS, Duolingo English Test.",
  },
  {
    icon: Users,
    color: "bg-turtle-lime",
    title: "Cá nhân hoá trong lớp nhóm",
    desc: "Mỗi lớp cố định 4 học viên — giáo viên theo sát tiến độ và chỉnh sửa riêng cho từng bạn.",
  },
];

export function Activities() {
  return (
    <section id="phuong-phap" className="relative overflow-hidden bg-white py-16 md:py-24">
      <Starfish color="#FFD400" className="pointer-events-none absolute left-[3%] top-[8%] hidden h-10 w-10 rotate-12 opacity-50 lg:block" />
      <Shell color="#FF9FC2" className="pointer-events-none absolute right-[4%] top-[14%] hidden h-10 w-14 -rotate-6 opacity-50 lg:block" />
      <Fish color="#00D4FF" className="pointer-events-none absolute right-[6%] bottom-[10%] hidden h-6 w-10 animate-sway opacity-40 lg:block" />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-heading text-sm font-semibold uppercase tracking-wide text-turtle-cobalt">
            Vì sao Turtle English khác biệt
          </span>
          <h2 className="font-heading mt-2 text-3xl font-semibold text-turtle-navy sm:text-4xl">
            Không học vẹt — con hiểu, nhớ lâu và dám nói
          </h2>
          <p className="mt-4 font-body text-turtle-navy/70">
            Học thuộc lòng rồi quên là nỗi sợ lớn nhất của ba mẹ. Vì vậy mỗi buổi học
            tại Turtle English đều có hoạt động thực hành song song với lý thuyết — để con
            không chỉ biết, mà còn dùng được tiếng Anh ngay.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
            <Card
              key={it.title}
              className="group rounded-3xl border-2 border-turtle-ice p-6 shadow-none transition-all hover:-translate-y-1 hover:border-turtle-cobalt/30 hover:shadow-lg"
            >
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl ${it.color} text-white shadow-md transition-transform group-hover:scale-110 group-hover:rotate-3`}
              >
                <it.icon size={26} />
              </div>
              <h3 className="font-heading mt-5 text-lg font-semibold text-turtle-navy">
                {it.title}
              </h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-turtle-navy/70">
                {it.desc}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
