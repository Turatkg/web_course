"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { Continent, QuizQuestion } from "../data";

const MAX_MISTAKES = 3;
const INITIAL_HINTS = 3;

// Массивди кокустук тартипте аралаштыруу (Fisher-Yates алгоритми)
function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// 1 туура + 3 туура эмес өлкөдөн турган 4 вариант түзүү
function buildOptions(
  question: QuizQuestion,
  allQuestions: QuizQuestion[]
): string[] {
  const wrongPool = shuffleArray(
    allQuestions
      .filter((q) => q.correctCountry !== question.correctCountry)
      .map((q) => q.correctCountry)
  );
  return shuffleArray([question.correctCountry, ...wrongPool.slice(0, 3)]);
}

interface QuizGameProps {
  continent: Continent;
  onBackToContinents: () => void;
}

type GameStatus = "playing" | "gameover" | "victory";

// Тандалган континент боюнча сүрөттүү тест оюну (Flutter'деги CountryQuizScreen аналогу)
export function QuizGame({ continent, onBackToContinents }: QuizGameProps) {
  const [questions, setQuestions] = useState<QuizQuestion[]>(() =>
    shuffleArray(continent.questions)
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [options, setOptions] = useState<string[]>(() =>
    buildOptions(questions[0], continent.questions)
  );

  const [correctCount, setCorrectCount] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [hintsLeft, setHintsLeft] = useState(INITIAL_HINTS);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [eliminatedOptions, setEliminatedOptions] = useState<string[]>([]);
  const [isLocked, setIsLocked] = useState(false);
  const [status, setStatus] = useState<GameStatus>("playing");

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  // Тестти кайра баштан баштоо
  function restartQuiz() {
    if (timerRef.current) clearTimeout(timerRef.current);
    const shuffled = shuffleArray(continent.questions);
    setQuestions(shuffled);
    setCurrentIndex(0);
    setOptions(buildOptions(shuffled[0], continent.questions));
    setCorrectCount(0);
    setMistakes(0);
    setHintsLeft(INITIAL_HINTS);
    setSelectedAnswer(null);
    setEliminatedOptions([]);
    setIsLocked(false);
    setStatus("playing");
  }

  // 50/50 жардам (лампочка): 2 туура эмес вариантты өчүрөт
  function handleUseHint() {
    if (isLocked || hintsLeft <= 0 || eliminatedOptions.length > 0) return;
    const correct = questions[currentIndex].correctCountry;
    const wrongOptions = shuffleArray(options.filter((opt) => opt !== correct));

    setHintsLeft((prev) => prev - 1);
    setEliminatedOptions(wrongOptions.slice(0, 2));
  }

  // 4 варианттын бири басылганда иштейт
  function handleSelectAnswer(answer: string) {
    if (isLocked || status !== "playing") return;

    const currentQuestion = questions[currentIndex];
    const isCorrect = answer === currentQuestion.correctCountry;
    const nextMistakes = isCorrect ? mistakes : mistakes + 1;

    setSelectedAnswer(answer);
    setIsLocked(true);
    if (isCorrect) {
      setCorrectCount((prev) => prev + 1);
    } else {
      setMistakes(nextMistakes);
    }

    timerRef.current = setTimeout(() => {
      if (nextMistakes >= MAX_MISTAKES) {
        setStatus("gameover");
        return;
      }

      if (currentIndex + 1 >= questions.length) {
        setStatus("victory");
        return;
      }

      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      setOptions(buildOptions(questions[nextIndex], continent.questions));
      setSelectedAnswer(null);
      setEliminatedOptions([]);
      setIsLocked(false);
    }, isCorrect ? 650 : 950);
  }

  const currentQuestion = questions[currentIndex];
  const remainingLives = MAX_MISTAKES - mistakes;
  const progressPercent = Math.round(
    ((currentIndex + 1) / questions.length) * 100
  );

  // Ар бир жооп баскычынын түс абалы (туура / ката / өчүрүлгөн / кадимки)
  function getOptionClasses(option: string): string {
    const correct = currentQuestion.correctCountry;

    if (selectedAnswer !== null) {
      if (option === correct) {
        return "border-emerald-500 bg-emerald-600 text-white shadow-md";
      }
      if (option === selectedAnswer) {
        return "border-red-500 bg-red-500 text-white shadow-md";
      }
    }

    if (eliminatedOptions.includes(option)) {
      return "border-slate-200 bg-slate-100 text-slate-300 line-through cursor-not-allowed opacity-50";
    }

    return "border-slate-200 bg-white text-slate-800 hover:border-emerald-400 hover:bg-emerald-50/50 hover:shadow-sm cursor-pointer";
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-8 sm:px-6">
      <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xl shadow-slate-200/60 sm:p-8">
        {/* Жогорку панель: Артка | 50/50 Жардам | Прогресс саны | 3 Жүрөк | Кайра баштоо */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBackToContinents}
              className="cursor-pointer rounded-xl border border-slate-200 px-3 py-1.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
            >
              ← Континенттер
            </button>

            <button
              type="button"
              onClick={handleUseHint}
              disabled={
                isLocked || hintsLeft <= 0 || eliminatedOptions.length > 0
              }
              title="50/50 жардам (2 туура эмес жоопту өчүрөт)"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-sm font-bold text-amber-800 transition hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <span>💡</span>
              <span>{hintsLeft}</span>
            </button>
          </div>

          <span className="text-base font-bold text-slate-800">
            {currentIndex + 1} / {questions.length}
          </span>

          <div className="flex items-center gap-3">
            {/* 3 жүрөк (3 катага чейин мүмкүнчүлүк) */}
            <div className="flex items-center gap-1 text-lg" aria-label="Жүрөктөр">
              {Array.from({ length: MAX_MISTAKES }).map((_, idx) => (
                <span key={idx}>{idx < remainingLives ? "❤️" : "🤍"}</span>
              ))}
            </div>

            <button
              type="button"
              onClick={restartQuiz}
              className="cursor-pointer rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
            >
              ↻ Кайра
            </button>
          </div>
        </div>

        {/* Жашыл прогресс тилкеси */}
        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Борбор шаардын аталышы */}
        <div className="mt-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600">
            {continent.name} • Борбор шаар
          </p>
          <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {currentQuestion.capital}
          </h2>
        </div>

        {/* Борбор шаардын сүрөтү */}
        <div className="relative mt-5 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100">
          <Image
            src={currentQuestion.imagePath}
            alt={currentQuestion.capital}
            fill
            sizes="(max-width: 768px) 100vw, 720px"
            priority
            className="object-cover"
          />
        </div>

        {/* 4 өлкө варианты (2x2 торчо) */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {options.map((option) => {
            const isEliminated = eliminatedOptions.includes(option);
            return (
              <button
                key={option}
                type="button"
                disabled={isLocked || isEliminated}
                onClick={() => handleSelectAnswer(option)}
                className={`rounded-2xl border px-5 py-4 text-center text-base font-bold transition-all duration-150 ${getOptionClasses(
                  option
                )}`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      {/* Оюндун жыйынтык терезеси (Жеңиш же 3 ката) */}
      {status !== "playing" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-sm rounded-3xl bg-white p-7 text-center shadow-2xl">
            <div
              className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full text-3xl ${
                status === "victory" ? "bg-emerald-50" : "bg-red-50"
              }`}
            >
              {status === "victory" ? "🏆" : "💔"}
            </div>

            <h3 className="mt-4 text-xl font-bold text-slate-900">
              {status === "victory"
                ? `Азаматсыз! ${continent.name} бүттү`
                : "3 ката кетирдиңиз!"}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              {status === "victory" ? (
                <>
                  Туура жооптор:{" "}
                  <span className="font-bold text-slate-800">
                    {correctCount} / {questions.length}
                  </span>
                  <br />
                  Калган жүрөктөр:{" "}
                  <span className="font-bold text-slate-800">
                    {remainingLives} / {MAX_MISTAKES}
                  </span>
                </>
              ) : (
                <>
                  Сиз {correctCount} / {questions.length} суроого туура жооп
                  бердиңиз. Тестти кайра баштан баштайлы!
                </>
              )}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={onBackToContinents}
                className="cursor-pointer rounded-xl border border-slate-300 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Континенттер
              </button>
              <button
                type="button"
                onClick={restartQuiz}
                className="cursor-pointer rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                {status === "victory" ? "Кайра ойноо" : "Кайра баштоо"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
