import type {
  Article,
  CategoryId,
  DifficultyLevel,
  Lesson,
  MarkdownSection,
} from "../types/content";

const ASSET_VERSION = String(import.meta.env.VITE_ASSET_VERSION ?? "20261202");

/**
 * BASE_URL を考慮して public 配下の画像パスを解決する
 */
export const resolveAssetUrl = (path?: string): string | undefined => {
  if (!path) return undefined;
  if (/^https?:\/\//.test(path)) return path;
  const base = import.meta.env.BASE_URL.endsWith("/")
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  const clean = path.replace(/^\/+/, "");
  const sep = clean.includes("?") ? "&" : "?";
  return `${base}${clean}${sep}v=${ASSET_VERSION}`;
};

interface ParsedMarkdown {
  data: Record<string, string>;
  body: string;
}

const parseFrontmatter = (raw: string): ParsedMarkdown => {
  const normalized = raw.replace(/\r\n/g, "\n");
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    return { data: {}, body: normalized.trim() };
  }

  const frontmatterLines = match[1].split("\n");
  const data: Record<string, string> = {};
  for (const line of frontmatterLines) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const value = line
      .slice(idx + 1)
      .trim()
      .replace(/^["']|["']$/g, "");
    if (key) {
      data[key] = value;
    }
  }

  return { data, body: match[2].trim() };
};

const splitIntoSections = (
  body: string
): { introMarkdown: string; sections: MarkdownSection[] } => {
  const lines = body.split("\n");
  const introLines: string[] = [];
  const sections: MarkdownSection[] = [];

  let currentHeading: string | null = null;
  let currentLines: string[] = [];

  const flush = () => {
    if (currentHeading !== null) {
      sections.push({
        id: `section-${sections.length}`,
        heading: currentHeading,
        content: currentLines.join("\n").trim(),
      });
    }
  };

  for (const line of lines) {
    const h2Match = line.match(/^##\s+(.+)$/);
    if (h2Match) {
      flush();
      currentHeading = h2Match[1].trim();
      currentLines = [];
    } else if (currentHeading === null) {
      introLines.push(line);
    } else {
      currentLines.push(line);
    }
  }
  flush();

  return {
    introMarkdown: introLines.join("\n").trim(),
    sections,
  };
};

const toBool = (val?: string): boolean => val === "true";

const lessonModules = import.meta.glob<string>("../content/lessons/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

const articleModules = import.meta.glob<string>("../content/articles/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

export const LESSONS: Lesson[] = Object.values(lessonModules)
  .map((raw) => {
    const { data, body } = parseFrontmatter(raw);
    const { introMarkdown, sections } = splitIntoSections(body);
    return {
      id: data.id ?? "",
      courseId: data.courseId ?? "presentation-basics",
      order: Number(data.order ?? 999),
      label: data.label ?? "",
      lessonType: (data.lessonType === "extra" ? "extra" : "main") as
        | "main"
        | "extra",
      title: data.title ?? "",
      category: (data.category ?? "presentation") as CategoryId,
      level: (data.level ?? "基礎") as DifficultyLevel,
      date: data.date ?? "2026-12-01",
      readTime: data.readTime ?? "約5分",
      thumbnail: data.thumbnail,
      summary: data.summary ?? "",
      isRecommended: toBool(data.isRecommended),
      isPopular: toBool(data.isPopular),
      introMarkdown,
      sections,
      rawBody: body,
    };
  })
  .filter((lesson) => lesson.id !== "")
  .sort((a, b) => a.order - b.order);

export const ARTICLES: Article[] = Object.values(articleModules)
  .map((raw) => {
    const { data, body } = parseFrontmatter(raw);
    const { introMarkdown, sections } = splitIntoSections(body);
    return {
      id: data.id ?? "",
      title: data.title ?? "",
      category: (data.category ?? "presentation") as CategoryId,
      level: (data.level ?? "基礎") as DifficultyLevel,
      date: data.date ?? "2026-12-01",
      readTime: data.readTime ?? "約5分",
      thumbnail: data.thumbnail,
      summary: data.summary ?? "",
      isRecommended: toBool(data.isRecommended),
      isPopular: toBool(data.isPopular),
      relatedCourseId: data.relatedCourseId,
      introMarkdown,
      sections,
      rawBody: body,
    };
  })
  .filter((article) => article.id !== "")
  .sort((a, b) => b.date.localeCompare(a.date));

export const getLessonsByCourseId = (courseId: string): Lesson[] =>
  LESSONS.filter((lesson) => lesson.courseId === courseId).sort(
    (a, b) => a.order - b.order
  );

export const getLessonById = (
  courseId: string,
  lessonId: string
): Lesson | undefined =>
  LESSONS.find((l) => l.courseId === courseId && l.id === lessonId);

export const getArticleById = (id: string): Article | undefined =>
  ARTICLES.find((a) => a.id === id);
