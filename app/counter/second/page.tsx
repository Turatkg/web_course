import { Suspense } from "react";
import Link from "next/link";
import { LessonHeader } from "../../components/LessonHeader";

async function CountDisplay({
  searchParams,
}: {
  searchParams: Promise<{ count?: string }>;
}) {
  // Биринчи беттен URL (?count=...) аркылуу келген санды кабыл алуу
  const { count = "0" } = await searchParams;

  return (
    <div className="mt-8 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 p-8 text-center text-white shadow-lg shadow-emerald-600/20">
      <span className="text-xs font-semibold uppercase tracking-widest text-emerald-100">
        Биринчи беттен келген маани
      </span>
      <div className="mt-2 text-5xl font-extrabold tabular-nums">
        Сан: {count}
      </div>
    </div>
  );
}

// Бул Server Component — Flutter'деги StatelessWidget'тин аналогу
export default function SecondPage({
  searchParams,
}: {
  searchParams: Promise<{ count?: string }>;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      {/* Веб-навигация */}
      <LessonHeader
        breadcrumbs={[
          { label: "Counter App", href: "/counter" },
          { label: "Тапшырма 2" },
        ]}
        badgeText="Тапшырма 2"
        badgeTone="emerald"
      />

      {/* Негизги бөлүк */}
      <main className="flex flex-1 items-center justify-center px-6 py-12">
        <div className="w-full max-w-lg rounded-3xl border border-slate-200/80 bg-white p-8 shadow-xl shadow-slate-200/60 sm:p-10">
          <div className="text-center">
            <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              Маалымат кабыл алынды
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
              Тапшырма 2
            </h1>
            <p className="mt-1.5 text-sm text-slate-500">
              Бул сан биринчи беттен URL параметри аркылуу жөнөтүлдү
            </p>
          </div>

          <Suspense
            fallback={
              <div className="mt-8 rounded-2xl bg-slate-200 p-8 text-center text-2xl font-bold text-slate-500">
                Жүктөлүүдө...
              </div>
            }
          >
            <CountDisplay searchParams={searchParams} />
          </Suspense>

          <div className="mt-8 flex justify-center">
            <Link
              href="/counter"
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              ← Тапшырма 1ге кайтуу
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
