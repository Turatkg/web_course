import { BrandLogo } from "./BrandLogo";

// Веб-сайттын төмөнкү бөлүгү (Footer)
export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-6 text-sm text-slate-500 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <BrandLogo size="sm" />
          <p className="font-medium text-slate-700">
            FullStack Course 2 — Веб версиясы
          </p>
        </div>
        <p>Next.js & Tailwind CSS менен жасалды</p>
      </div>
    </footer>
  );
}
