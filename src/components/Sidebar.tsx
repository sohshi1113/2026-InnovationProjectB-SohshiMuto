import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, ChevronRight, Flame, FolderOpen } from "./Icons";
import { ARTICLES, LESSONS } from "../utils/contentLoader";
import { CATEGORIES, getCategoryName } from "../content/courses";

export const Sidebar = () => {
  const [keyword, setKeyword] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = keyword.trim();
    if (q) {
      navigate(`/courses?q=${encodeURIComponent(q)}`);
    } else {
      navigate("/courses");
    }
  };

  // 人気の教材・記事（講座の主要人気講＋人気単体記事をミックスして上位5件）
  const popularItems = [
    ...LESSONS.filter((l) => l.isPopular).map((l) => ({
      id: `lesson-${l.id}`,
      to: `/courses/${l.courseId}/lessons/${l.id}`,
      badge: l.label,
      title: l.title,
      categoryName: getCategoryName(l.category),
    })),
    ...ARTICLES.filter((a) => a.isPopular).map((a) => ({
      id: `article-${a.id}`,
      to: `/articles/${a.id}`,
      badge: "単体記事",
      title: a.title,
      categoryName: getCategoryName(a.category),
    })),
  ].slice(0, 5);

  const categoriesWithCount = CATEGORIES.map((category) => {
    const lessonCount = LESSONS.filter((l) => l.category === category.id).length;
    const articleCount = ARTICLES.filter(
      (a) => a.category === category.id
    ).length;
    return {
      ...category,
      count: lessonCount + articleCount,
    };
  });

  return (
    <aside className="w-full lg:w-80 shrink-0 space-y-6">
      {/* 検索ボックス：モックアップ準拠（白入力欄＋濃茶虫眼鏡ボタン） */}
      <form
        onSubmit={handleSearch}
        className="flex items-stretch shadow-[0_1px_3px_rgba(65,30,8,0.06)] rounded-md overflow-hidden border border-cream-300 bg-white"
      >
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="教材・記事を検索する"
          className="flex-1 px-3.5 py-2.5 text-sm text-ink-800 placeholder:text-ink-400 focus:outline-none bg-white"
        />
        <button
          type="submit"
          aria-label="検索"
          className="bg-brand-700 hover:bg-brand-600 text-white px-4 flex items-center justify-center transition-colors cursor-pointer"
        >
          <Search className="w-4 h-4" />
        </button>
      </form>

      {/* 人気の記事・教材：濃茶ヘッダー帯＋白ボックス */}
      <section className="bg-white border border-cream-300 rounded-md overflow-hidden shadow-[0_1px_3px_rgba(65,30,8,0.05)]">
        <div className="bg-brand-700 text-white px-4 py-2.5 flex items-center gap-2">
          <Flame className="w-4 h-4 text-brand-200" />
          <h2 className="text-sm font-bold tracking-wide">人気の記事・講座</h2>
        </div>
        <ul className="divide-y divide-cream-200">
          {popularItems.map((item, idx) => (
            <li key={item.id}>
              <Link
                to={item.to}
                className="flex items-start gap-3 p-3.5 hover:bg-cream-50 transition-colors group"
              >
                <span className="w-6 h-6 rounded-full bg-brand-100 text-brand-800 text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <div className="min-w-0">
                  <span className="inline-block text-[10px] font-bold bg-cream-200 text-brand-800 px-1.5 py-0.5 rounded mb-1">
                    {item.badge}
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-ink-800 group-hover:text-brand-600 leading-snug line-clamp-2 transition-colors">
                    {item.title}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* カテゴリ検索：濃茶ヘッダー帯＋白ボックス */}
      <section className="bg-white border border-cream-300 rounded-md overflow-hidden shadow-[0_1px_3px_rgba(65,30,8,0.05)]">
        <div className="bg-brand-700 text-white px-4 py-2.5 flex items-center gap-2">
          <FolderOpen className="w-4 h-4 text-brand-200" />
          <h2 className="text-sm font-bold tracking-wide">カテゴリ検索</h2>
        </div>
        <ul className="divide-y divide-cream-200">
          {categoriesWithCount.map((category) => (
            <li key={category.id}>
              <Link
                to={`/category/${category.id}`}
                className="px-4 py-3 flex items-center justify-between text-sm text-ink-700 hover:bg-cream-50 hover:text-brand-700 transition-colors group"
              >
                <span className="font-medium flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-brand-400 group-hover:translate-x-0.5 transition-transform" />
                  {category.name}
                </span>
                <span className="text-xs font-bold bg-cream-200 text-brand-800 px-2 py-0.5 rounded-full">
                  {category.count}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
};
