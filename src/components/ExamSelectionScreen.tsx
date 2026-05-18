import { motion } from "motion/react";
import { ArrowRight, ArrowLeft, BookOpen, User, Layers } from "lucide-react";
import { UserInfo } from "../types";

interface ExamSet {
  id: number;
  label: string;
  description: string;
}

interface Props {
  user: UserInfo;
  examSets: ExamSet[];
  onSelectExam: (examId: number) => void;
  onBack: () => void;
}

export default function ExamSelectionScreen({
  user,
  examSets,
  onSelectExam,
  onBack,
}: Props) {
  return (
    <div className="min-h-screen bg-[#0A0014] text-white flex items-center justify-center p-4 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(236,72,153,0.08),transparent_80%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,rgba(99,102,241,0.08),transparent_80%)]" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-5xl"
      >
        <div className="glass-card p-8 md:p-12 shadow-2xl border border-white/10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-white/40 font-bold mb-3">
                Bước tiếp theo
              </p>
              <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight">
                Chọn đề thi
              </h1>
              <p className="mt-4 text-sm text-white/60 max-w-2xl leading-relaxed">
                Sau khi nhập tên và lớp, bạn sẽ chọn đề thi muốn làm. Mỗi đề thi
                sử dụng dữ liệu riêng của mình và được quản lý bằng tệp dữ liệu
                như <span className="font-bold text-neon-pink">data.ts</span>,{" "}
                <span className="font-bold text-neon-pink">data1.ts</span>, và{" "}
                <span className="font-bold text-neon-purple">data2.ts</span>.
              </p>
            </div>
            <button
              onClick={onBack}
              className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white/80 hover:bg-white/10 transition"
            >
              <ArrowLeft className="w-4 h-4" />
              Quay lại
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-[1fr_2fr] mb-10">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 space-y-4">
              <div className="flex items-center gap-3 text-white/60">
                <User className="w-5 h-5 text-neon-pink" />
                <span className="uppercase text-[10px] font-bold tracking-[0.35em]">
                  Thí sinh
                </span>
              </div>
              <div>
                <p className="text-sm text-white/40">Họ và tên</p>
                <p className="text-lg font-black mt-1">{user.name}</p>
              </div>
              <div>
                <p className="text-sm text-white/40">Lớp</p>
                <p className="text-lg font-black mt-1">{user.className}</p>
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 space-y-4">
              <div className="flex items-center gap-3 text-white/60">
                <Layers className="w-5 h-5 text-neon-purple" />
                <span className="uppercase text-[10px] font-bold tracking-[0.35em]">
                  Chọn đề
                </span>
              </div>
              <p className="text-sm text-white/60 leading-relaxed">
                Chọn đề bạn muốn thi ngay bây giờ. Mỗi đề sẽ tải dữ liệu riêng
                và bắt đầu tính giờ khi bạn chọn.
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {examSets.map((exam) => (
              <button
                key={exam.id}
                onClick={() => onSelectExam(exam.id)}
                className="group rounded-[2rem] border border-white/10 bg-[#0A0014]/90 p-7 text-left transition hover:border-neon-pink/40 hover:bg-white/5"
              >
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-white/40 font-bold">
                      {exam.label}
                    </p>
                    <h2 className="text-2xl font-black mt-2 text-white">
                      {exam.description}
                    </h2>
                  </div>
                  <div className="w-12 h-12 rounded-3xl bg-neon-pink/10 flex items-center justify-center text-neon-pink transition group-hover:bg-neon-pink/20">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
                <p className="text-sm text-white/50 leading-relaxed">
                  Mỗi đề thi có bộ câu hỏi riêng được lưu trong tệp dữ liệu
                  riêng biệt, giúp bạn thi nhiều đề khác nhau đến từ các bộ đề
                  khác nhau.
                </p>
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
