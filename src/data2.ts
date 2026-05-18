import { Question, QuestionType } from "./types";

// Image mapping from src/hinh folder
const imageFiles = (import.meta as any).glob("./hinh/*", {
  eager: true,
  as: "url",
}) as Record<string, string>;
const IMAGES: Record<string, string> = Object.fromEntries(
  Object.entries(imageFiles).map(([path, url]) => [
    path.replace(/^.*\/([^/]+)$/, "$1"),
    url,
  ]),
);

function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

const tex = String.raw;

// Mã đề 1201 - Trang 1..4
const rawQuestions: Question[] = [
  // Phần I: câu 1-12 (chọn 1 phương án)
  {
    id: 1,
    type: QuestionType.SINGLE_CHOICE,
    content: tex`Tìm nguyên hàm của hàm số $f(x)=2\sin x$.`,
    options: [
      { id: "A", text: tex`$\int 2\sin x\,dx = -2\cos x + C$` },
      { id: "B", text: tex`$\int 2\sin x\,dx = 2\sin x + C$` },
      { id: "C", text: tex`$\int 2\sin x\,dx = 2\sin^2 x + C$` },
      { id: "D", text: tex`$\int 2\sin x\,dx = 2\cos x + C$` },
    ],
    correctOptionId: "A",
  },
  {
    id: 2,
    type: QuestionType.SINGLE_CHOICE,
    content: tex`Cho hình lập phương $ABCD A'B'C'D'$ cạnh $2$. Độ dài vectơ $\overrightarrow{u}=\overrightarrow{AB}+\overrightarrow{A'C'}$ bằng bao nhiêu?`,
    imageUrl: IMAGES["11.jpg"],
    options: [
      { id: "A", text: tex`$4\sqrt{3}$` },
      { id: "B", text: tex`$4\sqrt{2}$` },
      { id: "C", text: tex`$2\sqrt{3}$` },
      { id: "D", text: tex`$2\sqrt{2}$` },
    ],
    correctOptionId: "B",
  },
  {
    id: 3,
    type: QuestionType.SINGLE_CHOICE,
    content: tex`Cho hàm số $y=f(x)$ có bảng biến thiên như đề bài. Giá trị cực tiểu của hàm số là`,
    imageUrl: IMAGES["12.jpg"],
    options: [
      { id: "A", text: "0" },
      { id: "B", text: "2" },
      { id: "C", text: "-4" },
      { id: "D", text: "3" },
    ],
    correctOptionId: "C",
  },
  {
    id: 4,
    type: QuestionType.SINGLE_CHOICE,
    content: tex`Cho mẫu số liệu điểm: [6.5;7),[7;7.5),[7.5;8),[8;8.5),[8.5;9),[9;9.5),[9.5;10) với tần số tương ứng 8,10,16,24,13,7,4. Phương sai mẫu (làm tròn đến 0.01) là`,
    imageUrl: IMAGES["14.jpg"],
    options: [
      { id: "A", text: "0.62" },
      { id: "B", text: "0.79" },
      { id: "C", text: "0.78" },
      { id: "D", text: "0.61" },
    ],
    correctOptionId: "C",
  },
  {
    id: 5,
    type: QuestionType.SINGLE_CHOICE,
    content: tex`Cho hình lập phương $ABCD A'B'C'D'$. Mệnh đề nào sai?`,
    imageUrl: IMAGES["13.jpg"],
    options: [
      { id: "A", text: tex`$BD \parallel (CB'D')$` },
      { id: "B", text: tex`$BD \parallel (ACD')$` },
      { id: "C", text: tex`$BD \perp (ADD')$` },
      { id: "D", text: tex`$BD \perp (ACC')$` },
    ],
    correctOptionId: "D",
  },
  {
    id: 6,
    type: QuestionType.SINGLE_CHOICE,
    content: tex`Trong không gian $Oxyz$, cho mặt cầu tâm $I(0;2;-1)$ bán kính $R=5$. Phương trình mặt cầu là`,
    options: [
      { id: "A", text: tex`$x^2 + (y-2)^2 + (z+1)^2 = 25$` },
      { id: "B", text: tex`$x^2 + (y+2)^2 + (z+1)^2 = 25$` },
      { id: "C", text: tex`$x^2 + (y-2)^2 + (z-1)^2 = 25$` },
      { id: "D", text: tex`$(x-0)^2 + (y-2)^2 + (z+1)^2 = 5^2$` },
    ],
    correctOptionId: "A",
  },
  {
    id: 7,
    type: QuestionType.SINGLE_CHOICE,
    content: tex`Cho cấp số nhân $(u_n)$ với $u_1=3$ và $q=2$. Giá trị của $u_2$ là`,
    options: [
      { id: "A", text: tex`$\tfrac{3}{2}$` },
      { id: "B", text: "9" },
      { id: "C", text: "8" },
      { id: "D", text: "6" },
    ],
    correctOptionId: "D",
  },
  {
    id: 8,
    type: QuestionType.SINGLE_CHOICE,
    content: tex`Tập nghiệm của phương trình $\cos^2 x = \tfrac{1}{2}$ là`,
    options: [
      { id: "A", text: tex`$x=\pm\tfrac{\pi}{4}+k\pi$` },
      { id: "B", text: tex`$x=\pm\tfrac{\pi}{3}+k\pi$` },
      { id: "C", text: tex`$x=\pm\tfrac{\pi}{6}+k\pi$` },
      { id: "D", text: tex`$x=\pm\tfrac{\pi}{3}+2k\pi$` },
    ],
    correctOptionId: "A",
  },
  {
    id: 9,
    type: QuestionType.SINGLE_CHOICE,
    content: tex`Tiệm cận ngang của đồ thị hàm số $y=\dfrac{4x+1}{x-1}$ là`,
    options: [
      { id: "A", text: tex`$y=\tfrac{1}{4}$` },
      { id: "B", text: "$y=1$" },
      { id: "C", text: "$y=-1$" },
      { id: "D", text: "$y=4$" },
    ],
    correctOptionId: "D",
  },
  {
    id: 10,
    type: QuestionType.SINGLE_CHOICE,
    content: tex`Trong không gian $Oxyz$, cho $M(1;2;-1)$ và mặt phẳng $(P):x+y+z=2$. Mặt phẳng $(Q)$ qua $M$ và song song $(P)$ có phương trình`,
    options: [
      { id: "A", text: "x+y+z-6=0" },
      { id: "B", text: "x+y+z+1=0" },
      { id: "C", text: "x+y+z-4=0" },
      { id: "D", text: "x+y+z+4=0" },
    ],
    correctOptionId: "C",
  },
  {
    id: 11,
    type: QuestionType.SINGLE_CHOICE,
    content: tex`Cho hình chóp $SABC$ đáy tam giác vuông tại $A$, $AB=AC=a$, $SA\perp(ABC)$, $SA=3a$. Thể tích $V$ bằng`,
    options: [
      { id: "A", text: tex`$\dfrac{a^{3}}{3}$` },
      { id: "B", text: tex`$\dfrac{a^{3}}{3}$` },
      { id: "C", text: tex`$\dfrac{a^{3}}{6}$` },
      { id: "D", text: tex`$3a^3$` },
    ],
    correctOptionId: "B",
  },
  {
    id: 12,
    type: QuestionType.SINGLE_CHOICE,
    content: tex`Nghiệm của phương trình $x^{2}-39=0$ là`,
    options: [
      { id: "A", text: "x=-4" },
      { id: "B", text: "x=-3" },
      { id: "C", text: "x=4" },
      { id: "D", text: "x=3" },
    ],
    correctOptionId: "C",
  },

  // Phần II: đúng/sai (câu 1..4 tương ứng với id 13..16)
  {
    id: 13,
    type: QuestionType.TRUE_FALSE,
    content: tex`Một hộp có chứa 5 viên bi xanh và 7 viên bi đỏ. Bạn Nam lấy 1 viên, không hoàn lại, sau đó Minh lấy 2 viên.`,
    subQuestions: [
      {
        id: "a",
        text: "Xác suất Nam lấy viên đỏ là 7/12.",
        correctAnswer: true,
      },
      {
        id: "b",
        text: "Xác suất Minh lấy 2 viên đỏ khi Nam đã lấy 1 viên xanh là 7/22.",
        correctAnswer: false,
      },
      {
        id: "c",
        text: "Xác suất Nam lấy xanh và Minh lấy 1 xanh 1 đỏ là 5/22.",
        correctAnswer: false,
      },
      {
        id: "d",
        text: "Biết Minh lấy ít nhất 1 đỏ, xác suất Nam lấy đỏ là 9/16.",
        correctAnswer: true,
      },
    ],
  },
  {
    id: 14,
    type: QuestionType.TRUE_FALSE,
    content: tex`Cho hàm số $y=x^3-2x^2-3x$.`,
    subQuestions: [
      {
        id: "a",
        text: "Hàm số có đạo hàm $y'=3x^2-4x-3$.",
        correctAnswer: false,
      },
      { id: "b", text: "Hàm số đồng biến trên (0,2).", correctAnswer: false },
      {
        id: "c",
        text: "Đồ thị có tâm đối xứng I(1,-1).",
        correctAnswer: false,
      },
      {
        id: "d",
        text: "Diện tích tam giác OAB (với A,B cực trị) bằng 1.",
        correctAnswer: true,
      },
    ],
  },
  {
    id: 15,
    type: QuestionType.TRUE_FALSE,
    content: tex`Một ôtô giảm tốc từ 72 km/h xuống 36 km/h khi đến biển báo, sau đó chạy 200 m với vận tốc không đổi rồi tăng tốc trở lại 72 km/h sau 10 giây.`,
    subQuestions: [
      {
        id: "a",
        text: "Quãng đường từ phát hiện biển báo đến khi bắt đầu giảm tốc là 40 m.",
        correctAnswer: true,
      },
      {
        id: "b",
        text: "Hàm vận tốc giảm là $v_1(t)=-2.5t+40$ m/s.",
        correctAnswer: false,
      },
      {
        id: "c",
        text: "Ôtô đến biển báo sau 4 giây kể từ khi giảm tốc.",
        correctAnswer: true,
      },
      {
        id: "d",
        text: "Tổng quãng đường đến khi đạt 72 km/h là 450 m.",
        correctAnswer: true,
      },
    ],
  },
  {
    id: 16,
    type: QuestionType.TRUE_FALSE,
    content: tex`Trong không gian Oxyz, trạm thu phát đặt tại I(-3,5,2) bán kính 4 km.`,
    subQuestions: [
      {
        id: "a",
        text: "Phương trình mặt cầu là $(x+3)^2+(y-5)^2+(z-2)^2=16$.",
        correctAnswer: true,
      },
      {
        id: "b",
        text: "Khoảng cách xa nhất giữa hai điểm trong vùng phủ sóng là 8 km.",
        correctAnswer: true,
      },
      {
        id: "c",
        text: "Người ở A(-3,4,1) không thể sử dụng dịch vụ.",
        correctAnswer: false,
      },
      {
        id: "d",
        text: "Khoảng cách ngắn nhất từ B(2,6,2) đến vùng phủ sóng là 5.1 km.",
        correctAnswer: false,
      },
    ],
  },
];

// Shuffle single choice questions separately and keep TF order
const singleChoice = rawQuestions.filter(
  (q) => q.type === QuestionType.SINGLE_CHOICE,
);
const trueFalse = rawQuestions.filter(
  (q) => q.type === QuestionType.TRUE_FALSE,
);

const shuffledSingleChoice = shuffleArray(singleChoice).map((q) => {
  if (!q.options) return q;
  const correctOption = q.options.find((opt) => opt.id === q.correctOptionId);
  const correctText = correctOption?.text;
  const shuffledOptions = shuffleArray([...q.options]);
  const finalOptions = shuffledOptions.map((opt, index) => ({
    ...opt,
    id: String.fromCharCode(65 + index),
  }));
  const newCorrectOption = finalOptions.find((opt) => opt.text === correctText);
  return {
    ...q,
    options: finalOptions,
    correctOptionId: newCorrectOption?.id || q.correctOptionId,
  };
});

export const QUESTIONS: Question[] = [...shuffledSingleChoice, ...trueFalse];
