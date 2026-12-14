"use client";

import { useState } from "react";
import { LessonHeader } from "../components/LessonHeader";
import { QuizButton } from "./QuizButton";
import { quizQuestions } from "./quiz_data";

export default function QuizPage() {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [finished, setFinished] = useState(false);

  function checkAnswer(userAnswer: boolean) {
    if (finished) return;

    const isCorrect = userAnswer === quizQuestions[questionIndex].answer;
    setAnswers((current) => [...current, isCorrect]);
    if (isCorrect) setCorrectAnswers((current) => current + 1);

    if (questionIndex === quizQuestions.length - 1) {
      setFinished(true);
    } else {
      setQuestionIndex((current) => current + 1);
    }
  }

  function restartQuiz() {
    setQuestionIndex(0);
    setCorrectAnswers(0);
    setAnswers([]);
    setFinished(false);
  }

  const passed = correctAnswers >= Math.ceil(quizQuestions.length / 2);

  return (
    <div className="flex min-h-screen flex-col bg-[#333333] text-white">
      <LessonHeader
        breadcrumbs={[{ label: "Quiz App" }]}
        badgeText="Тапшырма 7"
        badgeTone="purple"
      />

      <main className="flex flex-1 items-center justify-center px-5 py-8 sm:px-8 sm:py-12">
        <section className="flex min-h-[min(690px,calc(100vh-150px))] w-full max-w-3xl flex-col rounded-3xl border border-white/10 bg-[#292929] p-5 shadow-2xl shadow-black/30 sm:p-9">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-300">
                Logic & Lists
              </p>
              <h1 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                Quiz App
              </h1>
            </div>
            <span className="rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-sm font-semibold text-slate-300">
              {finished ? quizQuestions.length : questionIndex + 1} / {quizQuestions.length}
            </span>
          </div>

          <div
            className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/10"
            role="progressbar"
            aria-label="Тесттин жүрүшү"
            aria-valuemin={0}
            aria-valuemax={quizQuestions.length}
            aria-valuenow={answers.length}
          >
            <div
              className="h-full rounded-full bg-indigo-400 transition-all duration-300"
              style={{ width: `${(answers.length / quizQuestions.length) * 100}%` }}
            />
          </div>

          <div className="flex flex-1 flex-col justify-center py-9 text-center sm:py-12">
            {finished ? (
              <div role="status" aria-live="polite">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-400/15 text-3xl">
                  {passed ? "🎉" : "💪"}
                </div>
                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-indigo-300">
                  Тест аягына чыкты
                </p>
                <h2 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
                  {correctAnswers} <span className="text-slate-500">/ {quizQuestions.length}</span>
                </h2>
                <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-slate-300 sm:text-lg">
                  {passed
                    ? "Азаматсыз, эң жакшы көрсөткүч!"
                    : "Жакшы, дагы бир жолу аракет кылып көрүңүз."}
                </p>
                <button
                  type="button"
                  onClick={restartQuiz}
                  className="mt-8 rounded-xl bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-blue-950/30 transition hover:bg-blue-500 active:scale-[0.98]"
                >
                  Кайра баштоо
                </button>
              </div>
            ) : (
              <>
                <p className="text-sm font-medium text-slate-400">
                  Бул билдирүү туурабы же катабы?
                </p>
                <h2
                  key={questionIndex}
                  className="mx-auto mt-5 max-w-2xl text-2xl font-bold leading-snug text-white sm:text-3xl sm:leading-snug"
                >
                  {quizQuestions[questionIndex].questionText}
                </h2>
              </>
            )}
          </div>

          {!finished && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
              <QuizButton text="Туура" color="green" onClick={() => checkAnswer(true)} />
              <QuizButton text="Ката" color="red" onClick={() => checkAnswer(false)} />
            </div>
          )}

          <div
            className="mt-6 flex min-h-10 items-center gap-2 overflow-x-auto border-t border-white/10 pt-4"
            aria-label="Жооптордун тарыхы"
          >
            {answers.map((isCorrect, index) => (
              <span
                key={index}
                aria-label={`Суроо ${index + 1}: ${isCorrect ? "туура" : "ката"}`}
                title={`Суроо ${index + 1}: ${isCorrect ? "туура" : "ката"}`}
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${
                  isCorrect ? "bg-[#4cb050]" : "bg-[#ef443a]"
                }`}
              >
                {isCorrect ? "✓" : "×"}
              </span>
            ))}
            {answers.length === 0 && (
              <span className="text-xs text-slate-500">Жооптор бул жерде көрүнөт</span>
            )}
            <span className="ml-auto shrink-0 text-xs font-medium text-slate-400">
              Туура: {correctAnswers}
            </span>
          </div>
        </section>
      </main>
    </div>
  );
}
