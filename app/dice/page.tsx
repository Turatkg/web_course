"use client";

import { useState } from "react";
import { LessonHeader } from "../components/LessonHeader";
import { DiceCard } from "./DiceCard";

// 1ден 6га чейин кокустук сан кайтаруучу жардамчы функция (Dart'тагы Random().nextInt(6) + 1)
function getRandomDice(): number {
  return Math.floor(Math.random() * 6) + 1;
}

// "use client" + useState — Flutter'деги DiceScreen (StatefulWidget) аналогу
export default function DicePage() {
  // Сол жана оң кубиктердин баштапкы маанилери (Flutter'дегидей: 2 жана 1)
  const [leftDice, setLeftDice] = useState(2);
  const [rightDice, setRightDice] = useState(1);

  // Анимацияны ар бир басканда кайра иштетүүчү эсептегич
  const [rollId, setRollId] = useState(0);

  // Эки кубикти тең кокустук сан менен жаңылоочу функция (kubiktiYrgyt)
  function kubiktiYrgyt() {
    setLeftDice(getRandomDice());
    setRightDice(getRandomDice());
    setRollId((prev) => prev + 1);
  }

  return (
    // Негизги фон: Flutter'деги #ffe93b сары түсүнүн веб-градиенти
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-[#fff066] via-[#ffe93b] to-[#facc15] text-slate-950">
      {/* Жалпы сабак шапкасы */}
      <LessonHeader
        breadcrumbs={[{ label: "4-сабак: Dice App" }]}
        badgeText="Тапшырма 5"
        badgeTone="amber"
      />

      {/* Негизги бөлүк */}
      <main className="flex flex-1 items-center justify-center px-6 py-12">
        <section className="flex w-full max-w-2xl flex-col items-center rounded-3xl border border-amber-950/10 bg-white/35 p-6 text-center shadow-2xl shadow-amber-950/15 backdrop-blur-md sm:p-10">
          <span className="rounded-full border border-slate-950/15 bg-white/60 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-slate-900">
            4-сабак • Random & State
          </span>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Кубик ыргытуу
          </h1>

          <p className="mt-1.5 text-sm font-medium text-slate-800/80">
            Каалаган кубикти же төмөнкү баскычты басып ыргытыңыз
          </p>

          {/* Эки кубик катар турат (Flutter'деги Row + DiceWidget аналогу) */}
          <div className="mt-8 flex w-full flex-col gap-4 sm:flex-row sm:gap-6">
            <DiceCard
              diceNumber={leftDice}
              rollId={rollId}
              label="Сол кубик"
              onRoll={kubiktiYrgyt}
            />
            <DiceCard
              diceNumber={rightDice}
              rollId={rollId}
              label="Оң кубик"
              onRoll={kubiktiYrgyt}
            />
          </div>

          {/* Жалпы сумма жана ыргытуу баскычы */}
          <div className="mt-8 flex flex-col items-center gap-4">
            <div className="rounded-full bg-slate-950/10 px-5 py-1.5 text-sm font-bold text-slate-950">
              Жалпы сумма: {leftDice + rightDice}
            </div>

            <button
              type="button"
              onClick={kubiktiYrgyt}
              className="cursor-pointer rounded-2xl bg-slate-950 px-8 py-3.5 text-base font-bold text-white shadow-lg shadow-slate-950/25 transition hover:bg-slate-800 active:scale-95"
            >
              🎲 Кубикти ыргытуу
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
