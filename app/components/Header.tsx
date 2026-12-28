import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { courseApps } from "../data/courseApps";

// Навигация баскычтарынын жалпы стили (DRY — эки баскыч бирдей стиль алат)
const navButtonClass =
  "rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700";

// Башкы беттин үстүнкү навигациясы (Navbar)
export function Header() {
  const readyCount = courseApps.filter((app) => Boolean(app.href)).length;

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:grid md:grid-cols-3">
        {/* Сол жагы: логотип жана курстун аталышы */}
        <Link href="/" className="flex items-center gap-3 justify-self-start">
          <BrandLogo size="lg" priority />
          <div>
            <span className="block text-lg font-bold leading-tight tracking-tight text-slate-900">
              FullStack Course 2
            </span>
            <span className="block text-xs font-medium text-slate-500">
              Web Portfolio Hub
            </span>
          </div>
        </Link>

        {/* Ортодогу меню */}
        <nav className="hidden items-center justify-center gap-3 md:flex">
          <Link href="/" className={navButtonClass}>
            Башкы бет
          </Link>
          <Link href="/#apps" className={navButtonClass}>
            Колдонмолор
          </Link>
        </nav>

        {/* Оң жагы: кирүү баскычы (кийинчерээк авторизация кошулат) */}
        <div className="flex items-center gap-3 justify-self-end">
          <div className="flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 md:hidden">
            {readyCount}/{courseApps.length} даяр
          </div>

          <button
            type="button"
            className="cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-slate-400 hover:bg-slate-50"
          >
            Кирүү
          </button>
        </div>
      </div>
    </header>
  );
}
