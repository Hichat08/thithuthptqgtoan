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
    content: "Nghiệm của phương trình $4^{x+2} = 4$ là",
    options: [
      { id: "A", text: "$x=2$" },
      { id: "B", text: "$x=-2$" },
      { id: "C", text: "$x=-1$" },
      { id: "D", text: "$x=1$" },
    ],
    correctOptionId: "B",
  },
  {
    id: 2,
    type: QuestionType.SINGLE_CHOICE,
    imageUrl: IMAGES["1.jpg"],
    content: tex`
      Cho hàm số $y=f(x)$ liên tục trên $\mathbb{R}$. Gọi $S$ là diện tích hình phẳng giới hạn bởi các đường $y=f(x)$, $y=0$, $x=-1$ và $x=5$ (hình minh họa). Mệnh đề nào sau đây đúng?`,
    options: [
      {
        id: "A",
        text: tex`$S = \int_{-1}^{1} f(x)\,dx - \int_{1}^{5} f(x)\,dx$`,
      },
      {
        id: "B",
        text: tex`$S = \int_{-1}^{1} f(x)\,dx + \int_{1}^{5} f(x)\,dx$`,
      },
      {
        id: "C",
        text: tex`$S = \int_{-1}^{1} f(x)\,dx - \int_{1}^{5} f(x)\,dx$`,
      },
      {
        id: "D",
        text: tex`$S = \int_{-1}^{1} f(x)\,dx + \int_{1}^{5} f(x)\,dx$`,
      },
    ],
    correctOptionId: "C",
  },
  {
    id: 3,
    type: QuestionType.SINGLE_CHOICE,
    content:
      "Cho cấp số nhân $(u_n)$ có $u_1 = 2$ và $u_2 = 6$. Công bội $q$ của cấp số nhân là",
    options: [
      { id: "A", text: "$q=2$" },
      { id: "B", text: "$q=3$" },
      { id: "C", text: "$q=4$" },
      { id: "D", text: "$q=12$" },
    ],
    correctOptionId: "B",
  },
  {
    id: 4,
    type: QuestionType.SINGLE_CHOICE,
    content: tex`
      Trong không gian với hệ tọa độ $Oxyz$, cho mặt cầu $(S):\; (x-1)^2+(y+2)^2+(z+1)^2=9$. Tâm $I$ của mặt cầu $(S)$ có tọa độ là`,
    options: [
      { id: "A", text: "I(1; 2; 1)" },
      { id: "B", text: "I(-1; 2; 1)" },
      { id: "C", text: "I(1; -2; -1)" },
      { id: "D", text: "I(1; 2; -1)" },
    ],
    correctOptionId: "C",
  },
  {
    id: 5,
    type: QuestionType.SINGLE_CHOICE,
    content:
      "Cho hàm số $y=f(x)$ có bảng biến thiên như hình bên. Hàm số đã cho nghịch biến trên khoảng nào dưới đây?",
    imageUrl: IMAGES["2.jpg"],
    options: [
      { id: "A", text: "(-∞; 0)" },
      { id: "B", text: "(0; +∞)" },
      { id: "C", text: "(0; 1)" },
      { id: "D", text: "(-∞; 1)" },
    ],
    correctOptionId: "A",
  },
  {
    id: 6,
    type: QuestionType.SINGLE_CHOICE,
    content: tex`
      Cho hình chóp $S.ABC$ có đáy $ABC$ là tam giác đều cạnh $a$. Biết $SA\perp(ABC)$ và $SA=3a$. Thể tích khối chóp $S.ABC$ bằng`,
    options: [
      { id: "A", text: tex`$\dfrac{a^3}{4}$` },
      { id: "B", text: tex`$\dfrac{a}{4}$` },
      { id: "C", text: tex`$\dfrac{3a^3}{4}$` },
      { id: "D", text: "$2a^3$" },
    ],
    correctOptionId: "A",
  },
  {
    id: 7,
    type: QuestionType.SINGLE_CHOICE,
    content: tex`
      Trong không gian với hệ tọa độ $Oxyz$, cho mặt phẳng $(P):\;4x-y-2z+5=0$. Vectơ nào sau đây là một vectơ pháp tuyến của mặt phẳng $(P)$?`,
    options: [
      { id: "A", text: tex`$(-4,\;1,\;2)$` },
      { id: "B", text: tex`$(4,\;1,\;-2)$` },
      { id: "C", text: tex`$(4,\;-2,\;1)$` },
      { id: "D", text: tex`$(4,\;-1,\;-2)$` },
    ],
    correctOptionId: "D",
  },
  {
    id: 8,
    type: QuestionType.SINGLE_CHOICE,
    content: "Họ nguyên hàm của hàm số $f(x)=e^x$ là",
    options: [
      { id: "A", text: tex`$\dfrac{e^{x+1}}{x+1}+C$` },
      { id: "B", text: "$e^x + C$" },
      { id: "C", text: "$e^{-x} + C$" },
      { id: "D", text: "$1 + Cx$" },
    ],
    correctOptionId: "B",
  },
  {
    id: 9,
    type: QuestionType.SINGLE_CHOICE,
    content:
      "Thống kê thời gian hoàn thành một bài tập (đơn vị: phút) của một số học sinh thu được kết quả sau: Thời gian trung bình (phút) để hoàn thành bài tập của các em học sinh là",
    imageUrl: IMAGES["3.jpg"],
    options: [
      { id: "A", text: "12,5" },
      { id: "B", text: "10,4" },
      { id: "C", text: "7" },
      { id: "D", text: "11,3" },
    ],
    correctOptionId: "B",
  },
  {
    id: 10,
    type: QuestionType.SINGLE_CHOICE,
    content:
      "Số cách chọn 5 học sinh từ 35 học sinh của lớp 11A để tham gia hoạt động tiếp sức mùa thi là",
    options: [
      { id: "A", text: "$C(35,5)$" },
      { id: "B", text: "$5^5$" },
      { id: "C", text: "$A(35,5)$" },
      { id: "D", text: "$5!$" },
    ],
    correctOptionId: "A",
  },
  {
    id: 11,
    type: QuestionType.SINGLE_CHOICE,
    content: tex`
      Trong không gian với hệ tọa độ $Oxyz$, cho hai vectơ $\mathbf{u}$ và $\mathbf{v}$ thỏa mãn $|\mathbf{u}|=5$, $|\mathbf{v}|=8$ và góc $(\mathbf{u},\mathbf{v})=120^{\circ}$. Phát biểu nào sau đây là đúng?`,
    options: [
      { id: "A", text: tex`$\mathbf{u}\cdot\mathbf{v} = -20\sqrt{3}$` },
      { id: "B", text: tex`$\mathbf{u}\cdot\mathbf{v} = 20$` },
      { id: "C", text: tex`$\mathbf{u}\cdot\mathbf{v} = 40$` },
      { id: "D", text: tex`$\mathbf{u}\cdot\mathbf{v} = -20$` },
    ],
    correctOptionId: "D",
  },
  {
    id: 12,
    type: QuestionType.SINGLE_CHOICE,
    content:
      "Cho hình chóp S.ABC có đáy ABC là tam giác vuông tại B, cạnh bên SA vuông góc với mặt đáy. Biết SA = AB. Góc giữa đường thẳng SB và mặt phẳng đáy bằng",
    imageUrl: IMAGES["4.jpg"],
    options: [
      { id: "A", text: "45°" },
      { id: "B", text: "90°" },
      { id: "C", text: "30°" },
      { id: "D", text: "60°" },
    ],
    correctOptionId: "A",
  },
  {
    id: 13,
    type: QuestionType.TRUE_FALSE,
    content: tex`
      Hình vẽ bên mô tả hiệu suất làm việc của hai công nhân tại một nhà máy trong thời gian 6 giờ. Công nhân A đang sản xuất với hiệu suất $Q_1'(t) = -t^{2} + 4t + 58$ sản phẩm mỗi giờ, trong khi công nhân B đang sản xuất với hiệu suất $Q_2'(t) = a t + 53$ sản phẩm mỗi giờ ($a\in\mathbb{R}$). Biết rằng hàm $Q_1(t)$ và $Q_2(t)$ mô phỏng số lượng sản phẩm làm được của công nhân A và công nhân B sau $t$ giờ.`,
    imageUrl: IMAGES["5.jpg"],
    subQuestions: [
      {
        id: "a",
        text: "Hiệu suất làm việc cực đại của công nhân A là 60 sản phẩm mỗi giờ.",
        correctAnswer: true,
      },
      {
        id: "b",
        text: "Giá trị a = -3.",
        correctAnswer: false,
      },
      {
        id: "c",
        text: "Sau 6 giờ làm việc, công nhân B hoàn thành được 228 sản phẩm.",
        correctAnswer: true,
      },
      {
        id: "d",
        text: "Sau 6 giờ làm việc, số sản phẩm hoàn thành của công nhân A nhiều hơn số sản phẩm hoàn thành của công nhân B.",
        correctAnswer: true,
      },
    ],
  },
  {
    id: 14,
    type: QuestionType.TRUE_FALSE,
    content: tex`Cho hàm số $y=f(x)=\dfrac{x^{2}-2x-4}{x+1}$.`,
    subQuestions: [
      {
        id: "a",
        text: tex`Hàm số đã cho có đạo hàm trên tập xác định là $f'(x)=\dfrac{x^{2}+2x+2}{(x+1)^{2}}$.`,
        correctAnswer: true,
      },
      {
        id: "b",
        text: tex`Hàm số đã cho đồng biến trên $\mathbb{R}\setminus\{-1\}$.`,
        correctAnswer: false,
      },
      {
        id: "c",
        text: "Đường tiệm cận xiên của đồ thị hàm số có phương trình là $y=x-3$.",
        correctAnswer: true,
      },
      {
        id: "d",
        text: "Tâm đối xứng của đồ thị hàm số là $I(1,-2)$.",
        correctAnswer: false,
      },
    ],
  },
  {
    id: 15,
    type: QuestionType.TRUE_FALSE,
    content:
      "Hệ thống kiểm soát nội dung của một trang mạng xã hội tự động đánh dấu các bài đăng vi phạm Luật an ninh mạng. Thống kê cho thấy có 25% số bài đăng bị hệ thống đánh dấu. Trong số các bài đăng bị đánh dấu, có 12% bài đăng đánh dấu nhầm (bài đăng không vi phạm Luật an ninh mạng nhưng bị đánh dấu). Trong số các bài đăng không bị đánh dấu, vẫn có 6% bài đăng vi phạm Luật an ninh mạng. Chọn ngẫu nhiên một bài đăng trên trang mạng xã hội này.",
    subQuestions: [
      {
        id: "a",
        text: "Xác suất chọn được bài đăng không bị hệ thống đánh dấu bằng 0,75.",
        correctAnswer: true,
      },
      {
        id: "b",
        text: "Xác suất chọn được bài đăng vi phạm, biết rằng nó không bị đánh dấu bằng 0,12.",
        correctAnswer: false,
      },
      {
        id: "c",
        text: "Xác suất chọn được bài đăng vi phạm bằng 0,265.",
        correctAnswer: true,
      },
      {
        id: "d",
        text: "Xác suất chọn được bài đăng bị đánh dấu, biết rằng nó là bài đăng vi phạm xấp xỉ bằng 0,83.",
        correctAnswer: true,
      },
    ],
  },
  {
    id: 16,
    type: QuestionType.TRUE_FALSE,
    content:
      "Trong không gian với hệ tọa độ Oxyz, một trạm thu phát sóng điện thoại di động được đặt ở vị trí I(-3;5;2) được thiết kế với bán kính phủ sóng là 4 km, mỗi đơn vị trên trục ứng với 1 km.",
    subQuestions: [
      {
        id: "a",
        text: "Phương trình mặt cầu (S) mô tả ranh giới bên ngoài của vùng phủ sóng trong không gian là $(x+3)^{2}+(y-5)^{2}+(z-2)^{2}=16$.",
        correctAnswer: true,
      },
      {
        id: "b",
        text: "Khoảng cách xa nhất giữa hai điểm thuộc vùng phủ sóng là 8 km.",
        correctAnswer: true,
      },
      {
        id: "c",
        text: "Người dùng điện thoại ở vị trí A(-3;4;1) không thể sử dụng dịch vụ của trạm thu phát sóng đó.",
        correctAnswer: false,
      },
      {
        id: "d",
        text: "Trong điều kiện giao thông thuận lợi, khoảng cách ngắn nhất để một người ở vị trí B(2;6;2) di chuyển tới vùng phủ sóng là 5,1 km.",
        correctAnswer: false,
      },
    ],
  },
];

// Shuffle single choice questions separately (first 24)
const singleChoice = rawQuestions.filter(
  (q) => q.type === QuestionType.SINGLE_CHOICE,
);
const trueFalse = rawQuestions.filter(
  (q) => q.type === QuestionType.TRUE_FALSE,
);

const shuffledSingleChoice = shuffleArray(singleChoice).map((q) => {
  if (!q.options) return q;

  // Find the text of the correct option before shuffling
  const correctOption = q.options.find((opt) => opt.id === q.correctOptionId);
  const correctText = correctOption?.text;

  // Shuffle the options
  const shuffledOptions = shuffleArray([...q.options]);

  // Re-assign A, B, C, D labels and find the new correctOptionId
  const finalOptions = shuffledOptions.map((opt, index) => ({
    ...opt,
    id: String.fromCharCode(65 + index), // A, B, C, D...
  }));

  const newCorrectOption = finalOptions.find((opt) => opt.text === correctText);

  return {
    ...q,
    options: finalOptions,
    correctOptionId: newCorrectOption?.id || q.correctOptionId,
  };
});

export const QUESTIONS: Question[] = [...shuffledSingleChoice, ...trueFalse];
