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

const rawQuestions: Question[] = [
  {
    id: 1,
    type: QuestionType.SINGLE_CHOICE,
    content: tex`Trong không gian $Oxyz$, cho hai điểm $A(3;2;-3)$ và $B(-1;2;5)$. Tìm tọa độ trung điểm $I$ của đoạn thẳng $AB$.`,
    options: [
      { id: "A", text: tex`$I(-2;2;1)$` },
      { id: "B", text: tex`$I(1;0;4)$` },
      { id: "C", text: tex`$I(2;0;8)$` },
      { id: "D", text: tex`$I(2;2;-1)$` },
    ],
    correctOptionId: "B",
  },
  {
    id: 2,
    type: QuestionType.SINGLE_CHOICE,
    content: tex`Cho khối chóp $S.ABC$ có đáy $ABC$ là tam giác vuông cân tại $B$ và $AC = a\sqrt{2}$, cạnh bên $SA\perp(ABC)$ và $SA = a$. Tính thể tích $V$ của khối chóp đã cho.`,
    imageUrl: IMAGES["6.jpg"],
    options: [
      { id: "A", text: tex`$\dfrac{a^{3}}{3}$` },
      { id: "B", text: tex`$\dfrac{a^{3}}{6}$` },
      { id: "C", text: tex`$3a^{3}$` },
      { id: "D", text: tex`$\dfrac{a^{3}}{2}$` },
    ],
    correctOptionId: "B",
  },
  {
    id: 3,
    type: QuestionType.SINGLE_CHOICE,
    content: tex`Khảo sát thời gian chơi thể thao trong một ngày của 40 học sinh lớp 12A, giáo viên thu được mẫu số liệu ghép nhóm như sau:\nThời gian (phút): $[30;40), [40;50), [50;60), [60;70), [70;80), [80;90)$\nSố học sinh: 2, 10, 16, 8, 2, 2.\nKhoảng tứ phân vị của mẫu số liệu ghép nhóm trên là`,
    imageUrl: IMAGES["7.jpg"],
    options: [
      { id: "A", text: tex`$\Delta = Q_{1}^{7}$` },
      { id: "B", text: tex`$\Delta = Q_{1}^{4}$` },
      { id: "C", text: tex`$\Delta = Q_{1}^{4,5}$` },
      { id: "D", text: tex`$\Delta = Q_{1}^{7,5}$` },
    ],
    correctOptionId: "C",
  },
  {
    id: 4,
    type: QuestionType.SINGLE_CHOICE,
    content: tex`Tìm nguyên hàm của hàm số $f(x)=x^{2}-\dfrac{2}{x^{2}}$.`,
    options: [
      { id: "A", text: tex`$F(x)=\dfrac{x^{3}}{3}-\dfrac{1}{x}+C$` },
      { id: "B", text: tex`$F(x)=\dfrac{x^{3}}{3}-\dfrac{2}{x}+C$` },
      { id: "C", text: tex`$F(x)=\dfrac{x^{3}}{3}+\dfrac{1}{x}+C$` },
      { id: "D", text: tex`$F(x)=\dfrac{x^{3}}{3}+\dfrac{2}{x}+C$` },
    ],
    correctOptionId: "D",
  },
  {
    id: 5,
    type: QuestionType.SINGLE_CHOICE,
    content: tex`Trong không gian $Oxyz$, đường thẳng $d:\;\dfrac{x+3}{1}=\dfrac{y-1}{1}=\dfrac{z-5}{-2}$ có một vectơ chỉ phương là`,
    options: [
      { id: "A", text: tex`$(-3;1;5)$` },
      { id: "B", text: tex`$(-1;-1;-2)$` },
      { id: "C", text: tex`$(3;1;5)$` },
      { id: "D", text: tex`$(1;1;2)$` },
    ],
    correctOptionId: "A",
  },
  {
    id: 6,
    type: QuestionType.SINGLE_CHOICE,
    content: tex`Cho hàm số $f(x)$ liên tục trên $\mathbb{R}$. Gọi $S$ là diện tích hình phẳng giới hạn bởi các đường $y=f(x)$, $y=0$, $x=-1$ và $x=4$. Mệnh đề nào dưới đây đúng?`,
    imageUrl: IMAGES["8.jpg"],
    options: [
      {
        id: "A",
        text: tex`$S=\int_{-1}^{4}f(x)\,dx-\int_{-1}^{1}f(x)\,dx$`,
      },
      {
        id: "B",
        text: tex`$S=\int_{-1}^{4}f(x)\,dx+\int_{-1}^{1}f(x)\,dx$`,
      },
      {
        id: "C",
        text: tex`$S=\int_{-1}^{4}f(x)\,dx-\int_{1}^{4}f(x)\,dx$`,
      },
      {
        id: "D",
        text: tex`$S=\int_{-1}^{1}f(x)\,dx-\int_{1}^{4}f(x)\,dx$`,
      },
    ],
    correctOptionId: "D",
  },
  {
    id: 7,
    type: QuestionType.SINGLE_CHOICE,
    content: tex`Cho hình lập phương $ABCD A'B'C'D'$. Góc giữa hai đường thẳng $BA'$ và $CD$ bằng`,
    imageUrl: IMAGES["9.jpg"],
    options: [
      { id: "A", text: "45°" },
      { id: "B", text: "60°" },
      { id: "C", text: "90°" },
      { id: "D", text: "30°" },
    ],
    correctOptionId: "A",
  },
  {
    id: 8,
    type: QuestionType.SINGLE_CHOICE,
    content: tex`Nghiệm của phương trình $\log_{3}(5x-2)=1$ là`,
    options: [
      { id: "A", text: "x=7" },
      { id: "B", text: "x=29" },
      { id: "C", text: "x=13" },
      { id: "D", text: "x=35" },
    ],
    correctOptionId: "B",
  },
  {
    id: 9,
    type: QuestionType.SINGLE_CHOICE,
    content: tex`Trong không gian $Oxyz$, cho hai điểm $A(0;0;1)$ và $B(2;1;3)$. Mặt phẳng đi qua $A$ và vuông góc với $AB$ có phương trình là`,
    options: [
      { id: "A", text: tex`$2x+4y+4z-4=0$` },
      { id: "B", text: tex`$2x+2y+11z-11=0$` },
      { id: "C", text: tex`$2x+2y+2z-2=0$` },
      { id: "D", text: tex`$2x+4y+17z-17=0$` },
    ],
    correctOptionId: "C",
  },
  {
    id: 10,
    type: QuestionType.SINGLE_CHOICE,
    content: tex`Cho cấp số nhân $(u_n)$ với $u_1=2$ và $u_2=6$. Giá trị của $u_3$ bằng`,
    options: [
      { id: "A", text: "18" },
      { id: "B", text: "10" },
      { id: "C", text: "3" },
      { id: "D", text: "24" },
    ],
    correctOptionId: "A",
  },
  {
    id: 11,
    type: QuestionType.SINGLE_CHOICE,
    content: tex`Tập nghiệm của phương trình $\tan 3x = \pi$ là`,
    options: [
      {
        id: "A",
        text: tex`$S=\{\frac{\pi}{3}+k\pi\mid k\in\mathbb{Z}\}$`,
      },
      {
        id: "B",
        text: tex`$S=\{\frac{2\pi}{3}+k\pi\mid k\in\mathbb{Z}\}$`,
      },
      {
        id: "C",
        text: tex`$S=\{\frac{2\pi}{6}+k\pi\mid k\in\mathbb{Z}\}$`,
      },
      {
        id: "D",
        text: tex`$S=\{\frac{\pi}{6}+k\pi\mid k\in\mathbb{Z}\}$`,
      },
    ],
    correctOptionId: "A",
  },
  {
    id: 12,
    type: QuestionType.SINGLE_CHOICE,
    content: tex`Đường tiệm cận đứng của đồ thị hàm số $y=\frac{x^{2}-3}{x+1}$ có phương trình là`,
    options: [
      { id: "A", text: "y=2" },
      { id: "B", text: "x=1" },
      { id: "C", text: "x=-1" },
      { id: "D", text: "y=-3" },
    ],
    correctOptionId: "C",
  },
  {
    id: 13,
    type: QuestionType.TRUE_FALSE,
    content: tex`Cho hàm số $f(x)=x^{4}-2x^{3}+8x+3$.`,
    subQuestions: [
      {
        id: "a",
        text: tex`Hàm số đã cho có đạo hàm là $f'(x)=x^{3}-4x^{2}+16$.`,
        correctAnswer: true,
      },
      {
        id: "b",
        text: "Hàm số $f(x)$ đồng biến trên các khoảng $(-2;0)$ và $(2;+\infty)$.",
        correctAnswer: true,
      },
      {
        id: "c",
        text: "Giá trị lớn nhất của hàm số $f(x)$ trên đoạn [1;3] bằng 12.",
        correctAnswer: true,
      },
      {
        id: "d",
        text: "Gọi A, B, C là ba điểm cực trị của đồ thị hàm số đã cho. Diện tích tam giác ABC bằng 16 (đvdt).",
        correctAnswer: false,
      },
    ],
  },
  {
    id: 14,
    type: QuestionType.TRUE_FALSE,
    content: tex`Để thúc đẩy kinh tế số, một tỉnh phê duyệt gói ngân sách 20 tỷ đồng để xây dựng hạ tầng công nghệ cho dự án Công viên phần mềm trong vòng 20 tháng. Gọi $t$ (tháng) là thời gian tính từ lúc bắt đầu dự án $(0\leq t\leq 20)$ và $V(t)$ (triệu đồng) là số tiền còn lại chưa giải ngân tại thời điểm $t$. Biết rằng tốc độ giải ngân $V'(t)$ tại thời điểm $t$ là $V'(t)=0,1\,t\,V(t)\,k\,e$, trong đó $k$ là hệ số tỉ lệ $(k<0)$. Toàn bộ số tiền 20 tỷ đồng được giải ngân vừa hết sau đúng 20 tháng.`,
    subQuestions: [
      {
        id: "a",
        text: "V(t) là một nguyên hàm của hàm số $V'(t)=0,1\,t\,V(t)\,k\,e$.",
        correctAnswer: true,
      },
      {
        id: "b",
        text: "Hệ số tỉ lệ $k = -\frac{1}{2000}e$.",
        correctAnswer: true,
      },
      {
        id: "c",
        text: "Sau 10 tháng, số tiền còn lại chưa giải ngân là 5,4 tỷ đồng (làm tròn kết quả đến hàng phần chục).",
        correctAnswer: false,
      },
      {
        id: "d",
        text: "Có duy nhất một thời điểm $t_0 \in (0;20)$ mà tại đó tốc độ giải ngân đúng bằng tốc độ giải ngân trung bình của cả dự án. Khi đó $t_0 > 12$.",
        correctAnswer: false,
      },
    ],
  },
  {
    id: 15,
    type: QuestionType.TRUE_FALSE,
    content: tex`Trên mặt đất bằng phẳng có ba chiếc cọc thẳng đứng, với ba chân cọc A, B, C tạo thành một tam giác vuông cân tại A và $AB = 60\text{ cm}$. Ba đỉnh cọc $A'$, $B'$, $C'$ có độ cao lần lượt là 50 cm, 50 cm và 120 cm. Phía trên đầu cọc, người ta đặt một quả cầu trang trí sao cho mặt cầu tiếp xúc với cả ba đỉnh $A'$, $B'$, $C'$. Chọn hệ trục tọa độ $Oxyz$ sao cho A là gốc tọa độ, AB là trục Ox, AC là trục Oy và AA'$ là trục cao.`,
    imageUrl: IMAGES["10.jpg"],
    subQuestions: [
      {
        id: "a",
        text: tex`$A'(0;0;120)$.`,
        correctAnswer: false,
      },
      {
        id: "b",
        text: tex`Mặt phẳng $(A'BC)$ có phương trình $5x+5y+6z-300=0$.`,
        correctAnswer: true,
      },
      {
        id: "c",
        text: "Đường thẳng $AC'$ tạo với mặt đất một góc 41° (làm tròn kết quả đến hàng đơn vị).",
        correctAnswer: false,
      },
      {
        id: "d",
        text: "Người ta muốn thay quả cầu hiện tại bằng một quả cầu mới có kích thước nhỏ nhất có thể sao cho mặt cầu này vẫn chạm được vào cả ba đỉnh cọc $A'$, $B'$, $C'$. Khi đó bán kính của quả cầu mới này bằng 55 cm.",
        correctAnswer: true,
      },
    ],
  },
  {
    id: 16,
    type: QuestionType.TRUE_FALSE,
    content: tex`Một hệ thống bán lẻ nhập khẩu điện thoại từ hai nhà máy A và B. Biết rằng nhà máy A cung cấp 60% số lượng, nhà máy B cung cấp 40% số lượng. Tỉ lệ điện thoại đạt chuẩn của nhà máy A là 95%, của nhà máy B là 90%. Khi có đơn đặt hàng online, hệ thống sẽ xuất ngẫu nhiên 1 chiếc điện thoại để giao. Quy trình xuất kho như sau: Nếu đơn hàng là giao hỏa tốc, hệ thống chỉ xuất điện thoại từ kho của nhà máy A. Còn nếu đơn hàng là giao tiêu chuẩn, hệ thống xuất ngẫu nhiên 1 chiếc điện thoại bất kỳ trong kho chung của cả 2 nhà máy (xác suất chọn các máy là như nhau). Biết 20% đơn hàng của hệ thống là giao hỏa tốc, 80% đơn hàng là giao tiêu chuẩn.`,
    subQuestions: [
      {
        id: "a",
        text: "Xác suất để chiếc điện thoại được xuất kho thuộc nhà máy A là 0,48.",
        correctAnswer: false,
      },
      {
        id: "b",
        text: "Xác suất để chiếc điện thoại được xuất kho là của nhà máy B và đạt chuẩn là 0,288.",
        correctAnswer: true,
      },
      {
        id: "c",
        text: "Xác suất chiếc điện thoại được xuất kho là điện thoại đạt chuẩn bằng 0,744.",
        correctAnswer: false,
      },
      {
        id: "d",
        text: "Giả sử chiếc điện thoại được giao cho khách không đạt chuẩn. Xác suất để chiếc điện thoại đó do nhà máy B sản xuất là 17/33.",
        correctAnswer: true,
      },
    ],
  },
];

// Shuffle single choice questions separately (first 12)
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



