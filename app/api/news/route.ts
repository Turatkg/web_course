import type { NewsArticle } from "../../news/types";

const GNEWS_BASE_URL = "https://gnews.io/api/v4";

interface RawGNewsArticle {
  title?: string;
  description?: string;
  content?: string;
  image?: string;
  url?: string;
  publishedAt?: string;
  source?: { name?: string };
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Текстти автоматтык түрдө кыргыз тилине которуу (Flutter'деги TranslationService аналогу)
async function translateToKyrgyz(text: string): Promise<string> {
  const trimmed = text.trim();
  if (!trimmed) return "";

  try {
    const url = new URL("https://translate.googleapis.com/translate_a/single");
    url.searchParams.set("client", "gtx");
    url.searchParams.set("sl", "auto");
    url.searchParams.set("tl", "ky");
    url.searchParams.set("dt", "t");
    url.searchParams.set("q", trimmed);

    const response = await fetch(url, {
      cache: "no-store",
      signal: AbortSignal.timeout(6000),
    });

    if (!response.ok) return trimmed;

    const decoded = (await response.json()) as unknown;
    if (Array.isArray(decoded) && Array.isArray(decoded[0])) {
      const translated = (decoded[0] as unknown[])
        .map((segment) =>
          Array.isArray(segment) && typeof segment[0] === "string"
            ? segment[0]
            : ""
        )
        .join("")
        .trim();
      return translated || trimmed;
    }
  } catch {
    // Которууда ката кетсе оригинал текстти кайтара беребиз
  }

  return trimmed;
}

// GNews API'ден макалаларды жүктөө (429 болсо 1 жолу кайра аракет кылат)
async function fetchGNews(
  endpoint: string,
  params: Record<string, string>,
  retryCount = 0
): Promise<NewsArticle[]> {
  const url = new URL(`${GNEWS_BASE_URL}/${endpoint}`);
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }

  const response = await fetch(url, {
    cache: "no-store",
    signal: AbortSignal.timeout(12000),
  });

  if (response.status === 429 && retryCount < 1) {
    await delay(1800);
    return fetchGNews(endpoint, params, retryCount + 1);
  }

  if (response.status === 429) {
    throw new Error(
      "GNews сурам чектөөсү (429). Бир нече секунддан кийин кайра аракет кылыңыз."
    );
  }

  if (!response.ok) {
    throw new Error(
      `Жаңылыктарды жүктөөдө ката кетти (код: ${response.status}).`
    );
  }

  const data = (await response.json()) as { articles?: RawGNewsArticle[] };
  const rawList = Array.isArray(data.articles) ? data.articles : [];

  return rawList.map((item) => ({
    title: item.title ?? "Аталышы жок",
    description: item.description ?? "",
    content: item.content ?? "",
    imageUrl: item.image ?? "",
    articleUrl: item.url ?? "",
    sourceName: item.source?.name ?? "News",
    publishedAt: item.publishedAt ?? new Date().toISOString(),
  }));
}

// Макалалардын аталышын, кыскача мазмунун жана текстин параллель кыргызчага которуу
async function translateArticles(
  articles: NewsArticle[]
): Promise<NewsArticle[]> {
  return Promise.all(
    articles.map(async (article) => {
      const [titleKy, descriptionKy, contentKy] = await Promise.all([
        translateToKyrgyz(article.title),
        translateToKyrgyz(article.description),
        translateToKyrgyz(article.content),
      ]);
      return { ...article, titleKy, descriptionKy, contentKy };
    })
  );
}

// GET /api/news (башкы жаңылыктар) же GET /api/news?q=AI (издөө)
export async function GET(request: Request) {
  const apiKey = process.env.GNEWS_API_KEY;
  if (!apiKey) {
    return Response.json(
      {
        error:
          "GNews API ачкычы табылган жок. .env.local файлына GNEWS_API_KEY кошуңуз.",
      },
      { status: 503 }
    );
  }

  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim() ?? "";

  try {
    // 1. Эгер издөө суроосу бар болсо
    if (query) {
      const rawResults = await fetchGNews("search", {
        q: query,
        lang: "en",
        sortby: "publishedAt",
        max: "6",
        apikey: apiKey,
      });
      const articles = await translateArticles(rawResults);
      return Response.json({ articles, updatedAt: new Date().toISOString() });
    }

    // 2. Башкы бет: 3 технология + 2 аба ырайы/табигый кырсык жаңылыгы
    const techRaw = await fetchGNews("top-headlines", {
      category: "technology",
      lang: "en",
      max: "3",
      apikey: apiKey,
    });

    // GNews Free планында 1 секундада 1 сурам чектөөсүн сактоо
    await delay(1200);

    const weatherRaw = await fetchGNews("search", {
      q: "flood OR tornado OR hurricane OR storm OR wildfire OR weather",
      lang: "en",
      sortby: "publishedAt",
      max: "2",
      apikey: apiKey,
    });

    const [techNews, weatherNews] = await Promise.all([
      translateArticles(techRaw),
      translateArticles(weatherRaw),
    ]);

    return Response.json({
      techNews,
      weatherNews,
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Жаңылыктарды жүктөөдө ката кетти.";
    return Response.json({ error: message }, { status: 502 });
  }
}
