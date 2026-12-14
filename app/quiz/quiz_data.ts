export interface Question {
  questionText: string;
  answer: boolean;
}

// Flutter долбоорундагы Quiz App суроолору.
export const quizQuestions: Question[] = [
  { questionText: "Кыргызстанда 7 область бар", answer: true },
  { questionText: "Бишкек шаары 1878-жылы негизделген", answer: true },
  { questionText: "Ысык-Көл дүйнөдөгү эң терең көл", answer: false },
  {
    questionText: "Кыргызстандын эң бийик чокусу — Жеңиш чокусу (7439 м)",
    answer: true,
  },
  { questionText: "Сулайман-Тоо Бишкек шаарында жайгашкан", answer: false },
  { questionText: "Кыргызстандын туусунда 40 күн нуру чагылдырылган", answer: true },
  { questionText: "Кыргызстанда темир жол каттамы жок", answer: false },
  { questionText: "Манас эпосу дүйнөдөгү эң чоң эпостордун бири", answer: true },
];
