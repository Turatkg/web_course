// Текстти автоматтык түрдө кыргыз тилине (ky) которуучу жалпы сервердик функция (DRY)
export async function translateToKyrgyz(text: string): Promise<string> {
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
