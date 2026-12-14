import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";

// Жол көрсөткүчтүн (breadcrumb) бир пункту: мисалы "Counter App" -> "/counter"
export interface BreadcrumbItem {
  label: string;
  href?: string; // Берилсе шилтеме болот, берилбесе учурдагы беттин аты катары чыгат
}

// Оң жактагы "Тапшырма" белгисинин түс варианттары
const badgeToneStyles = {
  blue: "bg-blue-50 text-blue-700 ring-blue-200",
  emerald: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  amber: "bg-amber-50 text-amber-800 ring-amber-300",
  teal: "bg-teal-50 text-teal-800 ring-teal-200",
  purple: "bg-purple-50 text-purple-700 ring-purple-200",
} as const;

interface LessonHeaderProps {
  breadcrumbs: BreadcrumbItem[]; // "Башкы бет" артынан келүүчү бет жолдору
  badgeText: string; // Оң бурчтагы текст (мис: "Тапшырма 3")
  badgeTone?: keyof typeof badgeToneStyles; // Белгинин түсү
  trailingActions?: ReactNode;
}

// Бардык сабак беттери үчүн жалпы үстүнкү шапка (Flutter'деги AppBar аналогу)
export function LessonHeader({
  breadcrumbs,
  badgeText,
  badgeTone = "blue",
  trailingActions,
}: LessonHeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        {/* Сол жагы: логотип + башкы бетке кайтуу + учурдагы беттин жолу */}
        <nav
          aria-label="Breadcrumb"
          className="flex min-w-0 items-center gap-2.5 text-sm sm:gap-3"
        >
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 font-semibold text-slate-500 transition hover:text-blue-600"
          >
            <BrandLogo size="md" />
            <span className="hidden sm:inline">Башкы бет</span>
          </Link>

          {breadcrumbs.map((crumb) => (
            <Fragment key={crumb.label}>
              <span className="text-slate-300">/</span>
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="truncate font-medium text-slate-500 transition hover:text-blue-600"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="truncate font-bold text-slate-900">
                  {crumb.label}
                </span>
              )}
            </Fragment>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          {trailingActions}
          {/* Оң жагы: сабактын тапшырма белгиси */}
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${badgeToneStyles[badgeTone]}`}
          >
            {badgeText}
          </span>
        </div>
      </div>
    </header>
  );
}
