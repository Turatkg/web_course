// GNews API'ден келген бир жаңылыктын модели (Flutter'деги NewsArticleModel аналогу)
export interface NewsArticle {
  title: string;
  description: string;
  content: string;
  imageUrl: string;
  articleUrl: string;
  sourceName: string;
  publishedAt: string; // ISO дата
  titleKy?: string;
  descriptionKy?: string;
  contentKy?: string;
}

// Кыргызча режим күйүп турса котормосун, болбосо оригиналды кайтарат
export function getDisplayTitle(
  article: NewsArticle,
  inKyrgyz: boolean
): string {
  return inKyrgyz && article.titleKy ? article.titleKy : article.title;
}

export function getDisplayDescription(
  article: NewsArticle,
  inKyrgyz: boolean
): string {
  return inKyrgyz && article.descriptionKy
    ? article.descriptionKy
    : article.description;
}

export function getDisplayContent(
  article: NewsArticle,
  inKyrgyz: boolean
): string {
  return inKyrgyz && article.contentKy ? article.contentKy : article.content;
}
