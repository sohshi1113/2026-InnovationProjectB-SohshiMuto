import { Link } from "react-router-dom";
import { Clock, CheckCircle2, FileText } from "./Icons";
import type { Article } from "../types/content";
import { getCategoryName } from "../content/courses";
import { resolveAssetUrl } from "../utils/contentLoader";

interface ArticleCardProps {
  article: Article;
  progress?: number;
}

const CATEGORY_ACCENT: Record<string, string> = {
  presentation: "from-brand-700 via-brand-600 to-brand-500",
  design: "from-[#6E3B1E] via-[#8A4F2B] to-[#B07148]",
  canva: "from-[#4E342E] via-[#6D4C41] to-[#8D6E63]",
  "research-logic": "from-[#3F2A1D] via-[#5C3D2E] to-[#7F5A46]",
};

export const ArticleCard = ({ article, progress = 0 }: ArticleCardProps) => {
  const thumbUrl = resolveAssetUrl(article.thumbnail);
  const categoryName = getCategoryName(article.category);
  const gradient =
    CATEGORY_ACCENT[article.category] ??
    "from-brand-700 via-brand-600 to-brand-500";

  return (
    <Link
      to={`/articles/${article.id}`}
      className="group bg-white border border-cream-300 rounded-lg overflow-hidden shadow-[0_1px_3px_rgba(65,30,8,0.06)] hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col h-full"
    >
      <div className="relative aspect-video overflow-hidden bg-brand-700">
        {thumbUrl ? (
          <img
            src={thumbUrl}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div
            className={`w-full h-full bg-gradient-to-br ${gradient} p-5 flex flex-col justify-between relative`}
          >
            {/* 装飾パターン */}
            <div className="absolute -right-6 -bottom-6 w-28 h-28 rounded-full bg-white/10" />
            <div className="absolute right-8 top-4 w-12 h-12 rounded-full bg-white/5" />

            <div className="flex items-center justify-between relative z-10">
              <span className="text-[11px] font-bold bg-white/20 backdrop-blur-xs text-white px-2.5 py-0.5 rounded-full">
                {categoryName}
              </span>
              <span className="text-[11px] font-bold bg-black/25 text-cream-100 px-2 py-0.5 rounded">
                {article.level}
              </span>
            </div>

            <div className="relative z-10">
              <p className="text-[11px] text-cream-200 font-medium flex items-center gap-1 mb-1">
                <FileText className="w-3 h-3" />
                単体記事
              </p>
              <p className="text-white font-extrabold text-sm sm:text-base leading-snug line-clamp-2 drop-shadow-xs">
                {article.title}
              </p>
            </div>
          </div>
        )}

        {progress > 0 && (
          <span
            className={`absolute bottom-2 right-2 text-[11px] font-bold px-2 py-0.5 rounded shadow-sm flex items-center gap-1 ${
              progress >= 100
                ? "bg-leaf-600 text-white"
                : "bg-white/95 text-brand-800"
            }`}
          >
            {progress >= 100 ? (
              <>
                <CheckCircle2 className="w-3 h-3" />
                読了
              </>
            ) : (
              `進行度 ${progress}%`
            )}
          </span>
        )}
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between gap-2.5">
        <div>
          <div className="flex items-center gap-2 text-[11px] text-ink-400 mb-1.5">
            <time>{article.date}</time>
            <span>•</span>
            <span className="inline-flex items-center gap-0.5">
              <Clock className="w-3 h-3" />
              {article.readTime}
            </span>
          </div>
          <h3 className="text-sm sm:text-[15px] font-bold text-ink-900 group-hover:text-brand-600 leading-snug transition-colors line-clamp-2">
            {article.title}
          </h3>
        </div>

        <p className="text-xs text-ink-500 leading-relaxed line-clamp-2">
          {article.summary}
        </p>
      </div>
    </Link>
  );
};
