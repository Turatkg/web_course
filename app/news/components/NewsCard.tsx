"use client";

import { useState } from "react";
import {
  getDisplayDescription,
  getDisplayTitle,
  type NewsArticle,
} from "../types";

const MONTHS = [
  "янв",
  "фев",
  "мар",
  "апр",
  "май",
  "июн",
  "июл",
  "авг",
  "сен",
  "окт",
  "ноя",
  "дек",
];

function formatDate(iso: string): string {
  const date = new Date(iso);
  return `${date.getDate()} ${MONTHS[date.getMonth()]}, ${date.getFullYear()}`;
}

interface NewsCardProps {
  article: NewsArticle;
  inKyrgyz: boolean;
  onOpen: (article: NewsArticle) => void;
}

// Бир жаңылыктын веб карточкасы (Flutter'деги NewsCard аналогу)
export function NewsCard({ article, inKyrgyz, onOpen }: NewsCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const title = getDisplayTitle(article, inKyrgyz);
  const description = getDisplayDescription(article, inKyrgyz);

  return (
    <article
      onClick={() => onOpen(article)}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-500/10"
    >
      {/* Жаңылыктын сүрөтү */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        {article.imageUrl && !imgFailed ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={article.imageUrl}
            alt={title}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-4xl text-slate-300">
            📰
          </div>
        )}
      </div>

      {/* Мазмуну */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="truncate font-semibold text-blue-600">
              {article.sourceName}
            </span>
            <span className="shrink-0 text-slate-400">
              {formatDate(article.publishedAt)}
            </span>
          </div>

          <h3 className="mt-2 line-clamp-3 text-base font-bold leading-snug text-slate-900 transition-colors group-hover:text-blue-600">
            {title}
          </h3>

          {description && (
            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-500">
              {description}
            </p>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold text-blue-600">
          <span>Толук окуу</span>
          <span className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </div>
      </div>
    </article>
  );
}
