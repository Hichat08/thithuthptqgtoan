import type { Question } from "./types";

const examFiles = (import.meta as any).glob("./data*.ts") as Record<
  string,
  () => Promise<{ QUESTIONS: Question[] }>
>;

export interface ExamSet {
  id: number;
  label: string;
  description: string;
}

const examEntries = Object.keys(examFiles)
  .map((path) => {
    const match = path.match(/\.\/data(?:([0-9]+))?\.ts$/);
    if (!match) return null;

    const rawId = match[1] ? Number(match[1]) : 0;
    const id = rawId === 0 ? 1 : rawId + 1;
    return { id, path };
  })
  .filter((entry): entry is { id: number; path: string } => entry !== null)
  .sort((a, b) => a.id - b.id);

export const EXAM_SETS: ExamSet[] = examEntries.map((entry) => ({
  id: entry.id,
  label: `Đề ${entry.id}`,
  description: `Mã đề 120${entry.id} - Toán 12 trắc nghiệm`,
}));

const examPathsById: Record<number, string> = Object.fromEntries(
  examEntries.map((entry) => [entry.id, entry.path]),
);

export const DEFAULT_EXAM_ID = EXAM_SETS[0]?.id ?? 1;

export async function loadQuestions(examId: number): Promise<Question[]> {
  const path = examPathsById[examId] ?? `./data${examId}.ts`;
  const loader = examFiles[path];
  if (!loader) {
    throw new Error(`Không tìm thấy đề thi ${examId}`);
  }

  const module = await loader();
  if (!module) {
    throw new Error(`Không tải được dữ liệu đề thi ${examId}`);
  }

  return module.QUESTIONS;
}
