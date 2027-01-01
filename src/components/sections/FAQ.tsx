import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Jellyfish, Anchor } from "@/components/OceanDecor";

const faqs = [
  {
    q: "Con mất gốc tiếng Anh, bắt đầu từ đâu?",
    a: "Mọi học viên đều làm bài test trình độ đầu vào miễn phí trước khi xếp lớp. Dựa trên kết quả, Turtle English xếp con vào đúng nhóm năng lực và xây lộ trình riêng — kể cả khi con chưa biết gì.",
  },
  {
    q: "Vì sao lớp chỉ có 4 học viên?",
    a: "Lớp đông khiến giáo viên khó kèm sát từng bạn. Với 4 học viên/lớp, con vẫn có môi trường học nhóm để thực hành giao tiếp, nhưng giáo viên vẫn theo sát và chỉnh sửa riêng cho từng con.",
  },
  {
    q: "Học phí có phát sinh thêm không?",
    a: "Không. Với lớp tiêu chuẩn, học phí đồng giá 89.000đ/buổi, đóng theo số buổi ba mẹ chọn mỗi tháng. Với nhóm luyện thi chứng chỉ (Cambridge, IELTS, Duolingo), học phí được giảm 25% sau khi con hoàn thành bài test đầu vào và nhận lộ trình cá nhân hoá — mức giá cụ thể được báo rõ ràng, không phát sinh thêm.",
  },
  {
    q: "Có bắt buộc đóng học phí theo quý hoặc theo năm không?",
    a: "Không. Ba mẹ đóng theo tháng và tự chọn số buổi học, có thể điều chỉnh linh hoạt theo lịch của gia đình mà không bị ràng buộc đóng trước nhiều tháng.",
  },
  {
    q: "Làm sao biết con đang tiến bộ?",
    a: "Giáo viên cập nhật tiến độ học tập của con sau mỗi giai đoạn, kèm nhận xét cụ thể về kỹ năng nghe – nói – đọc – viết để ba mẹ theo sát quá trình học của con.",
  },
];

export function FAQ() {
  return (
    <section className="relative overflow-hidden bg-white py-16 md:py-24">
      <Jellyfish color="#00D4FF" className="pointer-events-none absolute left-[4%] top-[10%] hidden h-16 w-14 animate-float opacity-40 lg:block" />
      <Anchor color="#0057FF" className="pointer-events-none absolute right-[5%] bottom-[8%] hidden h-14 w-12 opacity-30 lg:block" />
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <div className="text-center">
          <span className="font-heading text-sm font-semibold uppercase tracking-wide text-turtle-cobalt">
            Giải đáp thắc mắc
          </span>
          <h2 className="font-heading mt-2 text-3xl font-semibold text-turtle-navy sm:text-4xl">
            Ba mẹ thường hỏi
          </h2>
        </div>

        <Accordion type="single" collapsible className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem
              key={f.q}
              value={`item-${i}`}
              className="rounded-2xl border-2 border-turtle-ice bg-white px-5 transition-colors duration-200 hover:border-turtle-cobalt/20 data-[state=open]:border-turtle-cobalt/30"
            >
              <AccordionTrigger className="font-heading text-left text-base font-semibold text-turtle-navy hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="font-body text-sm leading-relaxed text-turtle-navy/70">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
