import Image from "next/image";
import Link from "next/link";
import { courseApps, type CourseAppItem } from "./data/courseApps";

function AppCard({ item }: { item: CourseAppItem }) {
  const formattedNumber = String(item.id).padStart(2, "0");
  const isReady = Boolean(item.href);

  const cardBody = (
    <article
      className={`group relative flex h-full flex-col justify-between rounded-2xl border bg-white p-6 transition-all duration-200 ${isReady
        ? "border-blue-200/80 shadow-sm hover:-translate-y-1 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/10"
        : "border-slate-200/80 opacity-85 hover:border-slate-300"
        }`}
    >
      <div>
        {/* Үстүнкү катар: иконка жана статус */}
        <div className="flex items-start justify-between gap-3">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-xl text-2xl transition-transform duration-200 group-hover:scale-105"
            style={{ backgroundColor: item.bgTint }}
          >
            {item.icon}
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-500">
              #{formattedNumber}
            </span>
            {isReady ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Даяр
              </span>
            ) : (
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500">
                Жакында
              </span>
            )}
          </div>
        </div>

        {/* Аталышы жана сүрөттөмөсү */}
        <div className="mt-5">
          <p
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: item.accent }}
          >
            {item.category}
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-600">
            {item.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
            {item.subtitle}
          </p>
        </div>
      </div>

      {/* Төмөнкү катар */}
      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
        {isReady ? (
          <>
            <span className="text-sm font-semibold text-blue-600">
              Колдонмону ачуу
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-transform duration-200 group-hover:translate-x-1 group-hover:bg-blue-600 group-hover:text-white">
              →
            </span>
          </>
        ) : (
          <span className="text-xs font-medium text-slate-400">
            Кийинки сабактарда кошулат
          </span>
        )}
      </div>
    </article>
  );

  if (item.href) {
    return (
      <Link href={item.href} className="block h-full">
        {cardBody}
      </Link>
    );
  }

  return cardBody;
}

export default function HomePage() {
  const readyCount = courseApps.filter((app) => Boolean(app.href)).length;
  const progressPercent = Math.round((readyCount / courseApps.length) * 100);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      {/* Веб-сайттын үстүнкү навигациясы (Navbar) */}
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logo_appitc.jpeg"
              alt="AppITC Logo"
              width={40}
              height={40}
              priority
              className="h-10 w-10 rounded-xl border border-slate-200 bg-white object-cover shadow-sm"
            />
            <div>
              <span className="block text-lg font-bold leading-tight tracking-tight text-slate-900">
                FullStack Course 2
              </span>
              <span className="block text-xs font-medium text-slate-500">
                Web Portfolio Hub
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            <Link
              href="/"
              className="text-sm font-semibold text-slate-900 transition hover:text-blue-600"
            >
              Башкы бет
            </Link>
            <a
              href="#apps"
              className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
            >
              Колдонмолор
            </a>
            <Link
              href="/counter"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700"
            >
              Counter App
            </Link>
          </nav>

          <div className="flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 md:hidden">
            {readyCount}/{courseApps.length} даяр
          </div>
        </div>
      </header>

      {/* Негизги бөлүк */}
      <main className="flex-1">
        {/* Hero бөлүмү */}
        <section className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white">
          {/* Декоративдик фон жарыктары */}
          <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />

          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-12 lg:py-20">
            {/* Сол тарап: текст жана баскычтар */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-blue-200 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                FullStack Course 2 — практикалык курсу
              </div>

              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-tight">
                Биздин курстун бардык колдонмолору —{" "}
                <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                  бир веб-сайтта
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Flutter аркылуу жасалган практикалык долбоорлорду Next.js менен
                заманбап веб-колдонмолорго айландырып жатабыз. Ар бир сабактын
                жыйынтыгын ушул жерден сынап көрүңүз.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/counter"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:bg-blue-400"
                >
                  1-сабакты ачуу (Counter App)

                </Link>
                <a
                  href="#apps"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Бардык тизмени көрүү
                </a>
              </div>
            </div>

            {/* Оң тарап: курстун статистика карточкасы */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-blue-200">
                    Курстун прогресси
                  </span>
                  <span className="rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
                    {progressPercent}%
                  </span>
                </div>

                {/* Прогресс тилкеси */}
                <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-400 to-emerald-400 transition-all"
                    style={{ width: `${Math.max(progressPercent, 8)}%` }}
                  />
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <p className="text-2xl font-bold text-white">
                      {courseApps.length}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-300">
                      Жалпы колдонмо
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <p className="text-2xl font-bold text-emerald-300">
                      {readyCount}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-300">
                      Вебге өткөрүлдү
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3 text-xs text-slate-300">
                  <span>Технологиялар</span>
                  <span className="font-semibold text-white">
                    Next.js • React • Tailwind
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Колдонмолордун торчосу (3 колонкалуу Grid) */}
        <section id="apps" className="mx-auto max-w-6xl px-6 py-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                Практикалык долбоорлор
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Биздин колдонмолордун тизмеси
              </h2>
            </div>
            <p className="text-sm text-slate-500">
              Жалпы{" "}
              <span className="font-semibold text-slate-900">
                {courseApps.length}
              </span>{" "}
              колдонмо •{" "}
              <span className="font-semibold text-emerald-600">
                {readyCount} даяр
              </span>
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courseApps.map((item) => (
              <AppCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      </main>

      {/* Веб-сайттын төмөнкү бөлүгү (Footer) */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-6 text-sm text-slate-500 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <Image
              src="/logo_appitc.jpeg"
              alt="AppITC Logo"
              width={28}
              height={28}
              className="h-7 w-7 rounded-lg border border-slate-200 bg-white object-cover"
            />
            <p className="font-medium text-slate-700">
              FullStack Course 2 — Веб версиясы
            </p>
          </div>
          <p>Next.js & Tailwind CSS менен жасалды</p>
        </div>
      </footer>
    </div>
  );
}
