"use client";

import { useEffect, useState } from "react";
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

interface FullArticleResponse {
  originalParagraphs: string[];
  kyrgyzParagraphs: string[];
  isFullArticle: boolean;
}

function formatFullDate(iso: string): string {
  const date = new Date(iso);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${day}.${month}.${date.getFullYear()} • ${hours}:${minutes}`;
}

function stripTruncatedSuffix(text: string): string {
  return text.replace(/\s*\.\.\.\s*\[\d+[^\]]*\]\s*$/, "").trim();
}

// Тандалган жаңылыкты толук окуу терезеси (Flutter'деги NewsDetailScreen + ArticleReaderService аналогу)
export function NewsDetailModal({
  article,
  initialInKyrgyz,
  onClose,
}: NewsDetailModalProps) {
  const [inKyrgyz, setInKyrgyz] = useState(initialInKyrgyz);
  const [imgFailed, setImgFailed] = useState(false);
  const [isLoadingFull, setIsLoadingFull] = useState(
    Boolean(article.articleUrl)
  );
  const [fullArticle, setFullArticle] = useState<FullArticleResponse | null>(
    null
  );

  // Модал ачылганда /api/news/article аркылуу толук макаланы жүктөп, кыргызчага которуу
  useEffect(() => {
    if (!article.articleUrl) return;
    let cancelled = false;

    async function loadFullArticle() {
      try {
        const res = await fetch(
          `/api/news/article?url=${encodeURIComponent(article.articleUrl)}`
        );
        if (!res.ok) return;
        const data = (await res.json()) as FullArticleResponse;
        if (!cancelled && data.isFullArticle) {
          setFullArticle(data);
        }
      } catch {
        // Сайт толук текстти бербесе, GNews берген кыскача мазмун кала берет
      } finally {
        if (!cancelled) setIsLoadingFull(false);
      }
    }

    void loadFullArticle();
    return () => {
      cancelled = true;
    };
  }, [article.articleUrl]);

  const title = getDisplayTitle(article, inKyrgyz);
  const description = getDisplayDescription(article, inKyrgyz);
  const fallbackContent = stripTruncatedSuffix(
    getDisplayContent(article, inKyrgyz)
  );
  const fullParagraphs = fullArticle
    ? inKyrgyz
      ? fullArticle.kyrgyzParagraphs
      : fullArticle.originalParagraphs
    : null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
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

            {/* Толук макала жүктөлүп жаткан учур */}
            {isLoadingFull ? (
              <div className="mt-5 space-y-4">
                {description && (
                  <p className="text-base leading-relaxed text-slate-700">
                    {description}
                  </p>
                )}
                <div className="flex items-center gap-3 rounded-2xl border border-blue-100 bg-blue-50/60 px-4 py-3 text-sm text-blue-800">
                  <span className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-blue-300 border-t-blue-600" />
                  <span>Толук макала жүктөлүп, кыргызчага которулууда...</span>
                </div>
              </div>
            ) : fullParagraphs && fullParagraphs.length > 0 ? (
              /* Толук макаланын бардык абзацтары */
              <div className="mt-5 space-y-4">
                {fullParagraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className={`leading-relaxed text-slate-700 ${
                      index === 0 ? "text-base font-medium text-slate-800" : "text-[15px]"
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            ) : (
              /* Эгер сайт толук текстти бербесе (мис: paywall), GNews мазмунун көрсөтөбүз */
              <div className="mt-5 space-y-4">
                {description && (
                  <p className="text-base font-medium leading-relaxed text-slate-800">
                    {description}
                  </p>
                )}
                {fallbackContent && fallbackContent !== description && (
                  <p className="text-[15px] leading-relaxed text-slate-700">
                    {fallbackContent}
                  </p>
                )}
              </div>
            )}

            {/* Булак маалыматы */}
            {article.articleUrl && (
              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="min-w-0 flex-1">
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
                  className="shrink-0 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                >
                  Булакка өтүү ↗
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
