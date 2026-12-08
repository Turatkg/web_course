"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

// "use client" + useState — Flutter'деги StatefulWidget жана setState'тин аналогу
export default function CounterPage() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      {/* Веб-навигация */}
      <header className="border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3 text-sm">
            <Link
              href="/"
              className="flex items-center gap-2.5 font-semibold text-slate-500 transition hover:text-blue-600"
            >
              <Image
                src="/logo_appitc.jpeg"
                alt="AppITC Logo"
                width={32}
                height={32}
                className="h-8 w-8 rounded-lg border border-slate-200 bg-white object-cover"
              />
              <span>Башкы бет</span>
            </Link>
            <span className="text-slate-300">/</span>
            <span className="font-bold text-slate-900">
              1-сабак: Counter App
            </span>
          </div>

          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-200">
            Тапшырма 1
          </span>
        </div>
      </header>

      {/* Негизги бөлүк */}
      <main className="flex flex-1 items-center justify-center px-6 py-12">
        <div className="w-full max-w-lg rounded-3xl border border-slate-200/80 bg-white p-8 shadow-xl shadow-slate-200/60 sm:p-10">
          <div className="text-center">
            <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
              Эсептегич колдонмо
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
              Тапшырма 1
            </h1>
            <p className="mt-1.5 text-sm text-slate-500">
              Санды өзгөртүп, экинчи бетке өткөрүү үчүн төмөнкү блокту басыңыз
            </p>
          </div>

          {/* Link — Flutter'деги GestureDetector + Navigator.push аналогу */}
          <Link
            href={`/counter/second?count=${count}`}
            className="group mt-8 block rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 p-8 text-center text-white shadow-lg shadow-slate-900/15 transition hover:scale-[1.01] hover:shadow-xl active:scale-[0.99]"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-300">
              Учурдагы сан
            </span>
            <div className="mt-2 text-5xl font-extrabold tabular-nums">
              Сан: {count}
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-medium text-blue-100 transition group-hover:bg-white/20">
              Тапшырма 2ге өтүү →
            </span>
          </Link>

          {/* Баскычтар */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setCount(count - 1)}
              className="flex h-14 w-20 cursor-pointer items-center justify-center rounded-xl bg-blue-600 text-2xl font-bold text-white shadow-md shadow-blue-600/25 transition hover:bg-blue-700 active:scale-95"
              aria-label="Азайтуу"
            >
              −
            </button>

            <button
              type="button"
              onClick={() => setCount(0)}
              className="h-14 cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 active:scale-95"
            >
              Тазалоо
            </button>

            <button
              type="button"
              onClick={() => setCount(count + 1)}
              className="flex h-14 w-20 cursor-pointer items-center justify-center rounded-xl bg-blue-600 text-2xl font-bold text-white shadow-md shadow-blue-600/25 transition hover:bg-blue-700 active:scale-95"
              aria-label="Көбөйтүү"
            >
              +
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
