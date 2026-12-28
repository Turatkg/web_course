"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import type { NewsArticle } from "../types";
import { NewsCard } from "./NewsCard";
import { NewsDetailModal } from "./NewsDetailModal";

const CACHE_KEY = "news_portal_cache_v1";
const CACHE_TTL_MS = 2 * 60 * 60 * 1000; // 2 саат (GNews API сурамдарын үнөмдөө үчүн)

interface CachedNews {
  techNews: NewsArticle[];
  weatherNews: NewsArticle[];
  updatedAt: string;
}

// 11-сабак: News Aggregator башкы веб-колдонмосу
export function NewsApp() {
  const [techNews, setTechNews] = useState<NewsArticle[]>([]);
  const [weatherNews, setWeatherNews] = useState<NewsArticle[]>([]);
  const [searchResults, setSearchResults] = useState<NewsArticle[] | null>(
    null
  );

  const [searchInput, setSearchInput] = useState("");
  const [activeQuery, setActiveQuery] = useState("");
  const [inKyrgyz, setInKyrgyz] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(
    null
  );

  // /api/news серверинен технология (3) жана аба ырайы (2) жаңылыктарын жүктөө
  const loadHomeNews = useCallback(async (forceRefresh = false) => {
    setError("");
    setSearchResults(null);
    setActiveQuery("");

    // Эгер кэш 2 сааттан эски болбосо, дароо ошону көрсөтөбүз
    if (!forceRefresh && typeof window !== "undefined") {
      const raw = window.localStorage.getItem(CACHE_KEY);
      if (raw) {
        try {
          const parsed = JSON.parse(raw) as CachedNews;
          const age = Date.now() - new Date(parsed.updatedAt).getTime();
          if (
            age < CACHE_TTL_MS &&
            Array.isArray(parsed.techNews) &&
            parsed.techNews.length > 0
          ) {
            setTechNews(parsed.techNews);
            setWeatherNews(parsed.weatherNews ?? []);
            setIsLoading(false);
            return;
          }
        } catch {
          // Кэш бузук болсо интернеттен жүктөйбүз
        }
      }
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/news");
      const data = (await response.json()) as {
        techNews?: NewsArticle[];
        weatherNews?: NewsArticle[];
        updatedAt?: string;
        error?: string;
      };

      if (!response.ok || data.error) {
        throw new Error(data.error ?? "Жаңылыктарды жүктөөдө ката кетти.");
      }

      const tech = data.techNews ?? [];
      const weather = data.weatherNews ?? [];
      setTechNews(tech);
      setWeatherNews(weather);

      const cachePayload: CachedNews = {
        techNews: tech,
        weatherNews: weather,
        updatedAt: data.updatedAt ?? new Date().toISOString(),
      };
      window.localStorage.setItem(CACHE_KEY, JSON.stringify(cachePayload));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Жаңылыктар жүктөлгөн жок."
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function init() {
      // Эгер кэш 2 сааттан эски болбосо, дароо ошону көрсөтөбүз
      const raw = window.localStorage.getItem(CACHE_KEY);
      if (raw) {
        try {
          const parsed = JSON.parse(raw) as CachedNews;
          const age = Date.now() - new Date(parsed.updatedAt).getTime();
          if (
            age < CACHE_TTL_MS &&
            Array.isArray(parsed.techNews) &&
            parsed.techNews.length > 0
          ) {
            await Promise.resolve();
            if (cancelled) return;
            setTechNews(parsed.techNews);
            setWeatherNews(parsed.weatherNews ?? []);
            setIsLoading(false);
            return;
          }
        } catch {
          // Кэш бузук болсо интернеттен жүктөйбүз
        }
      }

      try {
        const response = await fetch("/api/news");
        const data = (await response.json()) as {
          techNews?: NewsArticle[];
          weatherNews?: NewsArticle[];
          updatedAt?: string;
          error?: string;
        };

        if (cancelled) return;
        if (!response.ok || data.error) {
          throw new Error(data.error ?? "Жаңылыктарды жүктөөдө ката кетти.");
        }

        const tech = data.techNews ?? [];
        const weather = data.weatherNews ?? [];
        setTechNews(tech);
        setWeatherNews(weather);

        const cachePayload: CachedNews = {
          techNews: tech,
          weatherNews: weather,
          updatedAt: data.updatedAt ?? new Date().toISOString(),
        };
        window.localStorage.setItem(CACHE_KEY, JSON.stringify(cachePayload));
      } catch (err) {
        if (cancelled) return;
        setError(
          err instanceof Error ? err.message : "Жаңылыктар жүктөлгөн жок."
        );
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    void init();
    return () => {
      cancelled = true;
    };
  }, []);

  // Тема боюнча жаңылык издөө
  async function handleSearch(event: FormEvent) {
    event.preventDefault();
    const query = searchInput.trim();
    if (!query) return;

    setIsLoading(true);
    setError("");
    setActiveQuery(query);

    try {
      const response = await fetch(`/api/news?q=${encodeURIComponent(query)}`);
      const data = (await response.json()) as {
        articles?: NewsArticle[];
        error?: string;
      };

      if (!response.ok || data.error) {
        throw new Error(data.error ?? "Издөөдө ката кетти.");
      }

      setSearchResults(data.articles ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Издөө ишке ашкан жок.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 py-8">
      {/* Жогорку башкаруу тилкеси: Аталыш | Издөө | KY/EN | Жаңылоо */}
      <div className="flex flex-col gap-5 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
            11-сабак • REST API & Автоматтык котормо
          </p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            News Aggregator
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Технология жана аба ырайы боюнча акыркы жаңылыктар (KY / EN)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <form onSubmit={handleSearch} className="flex flex-1 sm:flex-none">
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Издөө (мис: AI, Flutter)..."
              className="w-full rounded-l-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:bg-white sm:w-56"
            />
            <button
              type="submit"
              disabled={isLoading || !searchInput.trim()}
              className="cursor-pointer rounded-r-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
            >
              Издөө
            </button>
          </form>

          <button
            type="button"
            onClick={() => setInKyrgyz((prev) => !prev)}
            className="cursor-pointer rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-bold text-blue-700 transition hover:bg-blue-100"
            title="Тилди алмаштыруу"
          >
            {inKyrgyz ? "🌐 KY (Кыргызча)" : "🌐 EN (Original)"}
          </button>

          <button
            type="button"
            onClick={() => void loadHomeNews(true)}
            disabled={isLoading}
            className="cursor-pointer rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
          >
            ↻ Жаңылоо
          </button>
        </div>
      </div>

      {/* Жүктөлүп жаткан абал */}
      {isLoading ? (
        <div className="flex flex-1 flex-col items-center justify-center py-24 text-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" />
          <p className="mt-4 text-sm font-medium text-slate-500">
            Жаңылыктар жүктөлүп, кыргызчага которулууда...
          </p>
        </div>
      ) : error ? (
        <div className="mx-auto my-16 max-w-md rounded-3xl border border-red-200 bg-white p-8 text-center shadow-sm">
          <div className="text-4xl">📡</div>
          <p className="mt-3 text-sm font-medium text-slate-700">{error}</p>
          <button
            type="button"
            onClick={() => void loadHomeNews(true)}
            className="mt-5 cursor-pointer rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Кайра аракет кылуу
          </button>
        </div>
      ) : searchResults !== null ? (
        /* Издөө натыйжалары */
        <section className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-slate-900">
              Издөө: &ldquo;{activeQuery}&rdquo; ({searchResults.length})
            </h2>
            <button
              type="button"
              onClick={() => {
                setSearchInput("");
                void loadHomeNews(false);
              }}
              className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-blue-600 transition hover:bg-blue-50"
            >
              ← Бардык жаңылыктарга кайтуу
            </button>
          </div>

          {searchResults.length === 0 ? (
            <p className="py-16 text-center text-sm text-slate-400">
              Бул суроо боюнча жаңылык табылган жок.
            </p>
          ) : (
            <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {searchResults.map((article, idx) => (
                <NewsCard
                  key={`${article.articleUrl}-${idx}`}
                  article={article}
                  inKyrgyz={inKyrgyz}
                  onOpen={setSelectedArticle}
                />
              ))}
            </div>
          )}
        </section>
      ) : (
        /* Негизги 2 бөлүм: Технология (3) жана Аба ырайы (2) */
        <div className="mt-8 flex flex-col gap-10">
          <section>
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
                <span>💻</span>
                <span>Жаңы технологиялар</span>
              </h2>
              <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
                {techNews.length} жаңылык
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {techNews.map((article, idx) => (
                <NewsCard
                  key={`${article.articleUrl}-${idx}`}
                  article={article}
                  inKyrgyz={inKyrgyz}
                  onOpen={setSelectedArticle}
                />
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
                <span>🌩️</span>
                <span>Аба ырайы жаңылыктары</span>
              </h2>
              <span className="rounded-full bg-amber-600 px-3 py-1 text-xs font-semibold text-white">
                {weatherNews.length} жаңылык
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {weatherNews.map((article, idx) => (
                <NewsCard
                  key={`${article.articleUrl}-${idx}`}
                  article={article}
                  inKyrgyz={inKyrgyz}
                  onOpen={setSelectedArticle}
                />
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Толук окуу модалы */}
      {selectedArticle && (
        <NewsDetailModal
          article={selectedArticle}
          initialInKyrgyz={inKyrgyz}
          onClose={() => setSelectedArticle(null)}
        />
      )}
    </main>
  );
}
