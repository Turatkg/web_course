import { translateToKyrgyz } from "../translate";

const HTML_ENTITIES: Record<string, string> = {
  "&nbsp;": " ",
  "&amp;": "&",
  "&quot;": '"',
  "&#39;": "'",
  "&apos;": "'",
  "&lt;": "<",
  "&gt;": ">",
  "&mdash;": "—",
  "&ndash;": "–",
  "&lsquo;": "'",
  "&rsquo;": "'",
  "&ldquo;": '"',
  "&rdquo;": '"',
  "&hellip;": "...",
};

const JUNK_KEYWORDS = [
  "cookie",
  "privacy policy",
  "terms of service",
  "all rights reserved",
  "subscribe now",
  "sign up for",
  "enable javascript",
  "advertisement",
];

// HTML тегдерди жана атайын символдорду тазалоо
function cleanHtmlText(raw: string): string {
  let text = raw.replace(/<[^>]+>/g, " ");

  for (const [entity, value] of Object.entries(HTML_ENTITIES)) {
    text = text.replaceAll(entity, value);
  }

  // Сан түрүндөгү HTML белгилерин (мис: &#8217;) декоддоо
  text = text.replace(/&#(\d+);/g, (_match, code: string) => {
    const num = Number(code);
    return Number.isFinite(num) ? String.fromCharCode(num) : "";
  });

  return text.replace(/\s+/g, " ").trim();
}

function isValidParagraph(text: string): boolean {
  if (text.length < 55) return false;
  const lower = text.toLowerCase();
  return !JUNK_KEYWORDS.some((keyword) => lower.includes(keyword));
}

// Коопсуздук үчүн бир гана тышкы http/https шилтемелерине уруксат беребиз
function isSafeExternalUrl(rawUrl: string): URL | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }
    const host = parsed.hostname.toLowerCase();
    if (
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "::1" ||
      host.startsWith("192.168.") ||
      host.startsWith("10.")
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

// GET /api/news/article?url=... — шилтемеден толук макаланы алып, кыргызчага которуу (ArticleReaderService аналогу)
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawUrl = searchParams.get("url")?.trim() ?? "";
  const targetUrl = isSafeExternalUrl(rawUrl);

  if (!targetUrl) {
    return Response.json(
      { originalParagraphs: [], kyrgyzParagraphs: [], isFullArticle: false },
      { status: 400 }
    );
  }

  try {
    const response = await fetch(targetUrl, {
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml",
      },
    });

    if (!response.ok) {
      return Response.json({
        originalParagraphs: [],
        kyrgyzParagraphs: [],
        isFullArticle: false,
      });
    }

    let html = await response.text();

    // Керексиз бөлүктөрдү (script, style, меню, footer) алып салабыз
    html = html.replace(
      /<(script|style|noscript|nav|footer|header|aside)[^>]*>[\s\S]*?<\/\1>/gi,
      " "
    );

    // Бардык <p>...</p> абзацтарын бөлүп алабыз (14 абзацка чейин)
    const paragraphs: string[] = [];
    const seen = new Set<string>();
    const regex = /<p[^>]*>([\s\S]*?)<\/p>/gi;

    let match: RegExpExecArray | null;
    while ((match = regex.exec(html)) !== null) {
      const clean = cleanHtmlText(match[1] ?? "");
      if (isValidParagraph(clean) && !seen.has(clean)) {
        seen.add(clean);
        paragraphs.push(clean);
        if (paragraphs.length >= 14) break;
      }
    }

    if (paragraphs.length < 2) {
      return Response.json({
        originalParagraphs: [],
        kyrgyzParagraphs: [],
        isFullArticle: false,
      });
    }

    // Бардык абзацтарды параллель түрдө кыргызчага которобуз
    const kyrgyzParagraphs = await Promise.all(
      paragraphs.map((p) => translateToKyrgyz(p))
    );

    return Response.json({
      originalParagraphs: paragraphs,
      kyrgyzParagraphs,
      isFullArticle: true,
    });
  } catch {
    return Response.json({
      originalParagraphs: [],
      kyrgyzParagraphs: [],
      isFullArticle: false,
    });
  }
}
