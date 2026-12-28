"use client";

import { useState } from "react";
import { CONTINENTS, type Continent } from "../data";
import { ContinentCard } from "./ContinentCard";
import { QuizGame } from "./QuizGame";

// Континент тандоо жана тест ойноо экрандарын башкаруучу компонент
export function CountryQuizApp() {
  const [selectedContinent, setSelectedContinent] = useState<Continent | null>(
    null
  );
  const [notice, setNotice] = useState("");
  const [showRules, setShowRules] = useState(false);

  function handleSelectContinent(continent: Continent) {
    if (continent.questions.length === 0) {
      setNotice(`${continent.name} өлкөлөрү жакында кошулат!`);
      return;
    }
    setNotice("");
    setSelectedContinent(continent);
  }

  if (selectedContinent) {
    return (
      <QuizGame
        continent={selectedContinent}
        onBackToContinents={() => setSelectedContinent(null)}
      />
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6 py-10">
      {/* Жогорку аталыш жана Оюндун эрежеси баскычы */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-600">
            10-сабак • Дүйнө өлкөлөрүнүн тести
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900">
            Capitals of the World
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            Континентти тандап, борбор шаардын сүрөтүнө карап кайсы өлкө экенин
            табыңыз
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowRules(true)}
          className="inline-flex shrink-0 cursor-pointer items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-xs transition hover:border-emerald-300 hover:text-emerald-700 sm:self-auto"
        >
          <span>❓</span>
          <span>Оюндун эрежеси</span>
        </button>
      </div>

      {/* "Жакында" континенти басылганда чыгуучу эскертүү */}
      {notice && (
        <div className="mt-5 flex items-center justify-between rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900">
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice("")}
            className="cursor-pointer font-bold text-amber-700 hover:text-amber-950"
          >
            ✕
          </button>
        </div>
      )}

      {/* 6 континенттин торчосу (3 колонкалуу Grid) */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CONTINENTS.map((continent) => (
          <ContinentCard
            key={continent.id}
            continent={continent}
            onSelect={handleSelectContinent}
          />
        ))}
      </div>

      {/* Оюндун эрежеси модалы */}
      {showRules && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            <h2 className="text-xl font-bold text-slate-900">Оюндун эрежеси</h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-600">
              <li>
                • Континентти тандап, борбор шаардын сүрөтүнө карап кайсы өлкө
                экенин табыңыз.
              </li>
              <li>• Сизде 3 жүрөк (мүмкүнчүлүк) бар.</li>
              <li>• 3 ката кетирсеңиз, тест кайра башынан башталат.</li>
              <li>
                • Жардам (💡 лампочка) 2 туура эмес жоопту өчүрүп берет.
              </li>
            </ul>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setShowRules(false)}
                className="cursor-pointer rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                Түшүнүктүү
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
