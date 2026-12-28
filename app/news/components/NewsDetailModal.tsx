"use client";

import { useState } from "react";
import {
  getDisplayContent,
  getDisplayDescription,
  getDisplayTitle,
  type NewsArticle,
} from "../types";

interface NewsDetailModalProps {
  article: NewsArticle;
  initialInKyrgyz: boolean;
  onClose: () => void;
}

function formatFullDate(iso: string): string {
  const date = new Date(iso);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${day}.${month}.${date.getFullYear()} • ${hours}:${minutes}`;
}

// Тандалган жаңылыкты толук окуу терезеси (Flutter'деги NewsDetailScreen аналогу)
export function NewsDetailModal({
  article,
  initialInKyrgyz,
  onClose,
}: NewsDetailModalProps) {
  const [inKyrgyz, setInKyrgyz] = useState(initialInKyrgyz);
  const [imgFailed, setImgFailed] = useState(false);

  const title = getDisplayTitle(article, inKyrgyz);
  const description = getDisplayDescription(article, inKyrgyz);
  const content = getDisplayContent(article, inKyrgyz);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
      >
        {/* Үстүнкү шапка: Булак | KY/EN которгуч | Жабуу */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-slate-900">
              {article.sourceName}
            </p>
            <p className="text-xs text-slate-400">
              {formatFullDate(article.publishedAt)}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setInKyrgyz((prev) => !prev)}
              className="cursor-pointer rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 transition hover:bg-blue-100"
            >
              {inKyrgyz ? "KY" : "EN"}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-slate-600 transition hover:bg-slate-200"
              aria-label="Жабуу"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Макаланын мазмуну */}
        <div className="overflow-y-auto">
          {article.imageUrl && !imgFailed && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={article.imageUrl}
              alt={title}
              onError={() => setImgFailed(true)}
              className="h-60 w-full object-cover sm:h-72"
            />
          )}

          <div className="p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold leading-snug text-slate-900">
              {title}
            </h2>

            {description && (
              <p className="mt-4 text-base font-medium leading-relaxed text-slate-700">
                {description}
              </p>
            )}

            {content && content !== description && (
              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-600">
                {content}
              </p>
            )}

            {article.articleUrl && (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-500">
                    Булак: {article.sourceName}
                  </p>
                  <p className="truncate text-xs text-slate-400">
                    {article.articleUrl}
                  </p>
                </div>

                <a
                  href={article.articleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
                >
                  Оригинал макаланы ачуу ↗
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
