import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Search,
  Layers,
  FileText,
  BookOpen,
  Clock,
  CheckCircle2,
  SlidersHorizontal,
} from "../components/Icons";
import { Layout } from "../components/Layout";
import { CourseCard } from "../components/CourseCard";
import { ArticleCard } from "../components/ArticleCard";
import { CATEGORIES, COURSES, getCategoryName } from "../content/courses";
import {
  ARTICLES,
  LESSONS,
  getLessonsByCourseId,
  resolveAssetUrl,
} from "../utils/contentLoader";
import {
  getCourseProgressSummary,
  loadLearningStore,
  type LearningStore,
} from "../utils/storage";
import type { DifficultyLevel } from "../types/content";

type ViewTab = "all" | "courses" | "articles";

export const CoursesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const [store, setStore] = useState<LearningStore>(() => loadLearningStore());
  const [activeTab, setActiveTab] = useState<ViewTab>("all");
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLevel, setSelectedLevel] = useState<"all" | DifficultyLevel>(
    "all"
  );

  useEffect(() => {
    setStore(loadLearningStore());
  }, []);

  useEffect(() => {
    setQuery(searchParams.get("q") ?? "");
  }, [searchParams]);

  const handleQueryChange = (value: string) => {
    setQuery(value);
    if (value.trim()) {
      setSearchParams({ q: value }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const normalizedQuery = query.trim().toLowerCase();

  const filteredLessons = LESSONS.filter((lesson) => {
    const matchCategory =
      selectedCategory === "all" || lesson.category === selectedCategory;
    const matchLevel =
      selectedLevel === "all" || lesson.level === selectedLevel;
    const matchQuery =
      normalizedQuery === "" ||
      lesson.title.toLowerCase().includes(normalizedQuery) ||
      lesson.label.toLowerCase().includes(normalizedQuery) ||
      lesson.summary.toLowerCase().includes(normalizedQuery);
    return matchCategory && matchLevel && matchQuery;
  });

  const filteredArticles = ARTICLES.filter((article) => {
    const matchCategory =
      selectedCategory === "all" || article.category === selectedCategory;
    const matchLevel =
      selectedLevel === "all" || article.level === selectedLevel;
    const matchQuery =
      normalizedQuery === "" ||
      article.title.toLowerCase().includes(normalizedQuery) ||
      article.summary.toLowerCase().includes(normalizedQuery);
    return matchCategory && matchLevel && matchQuery;
  });

  const isFiltering =
    normalizedQuery !== "" ||
    selectedCategory !== "all" ||
    selectedLevel !== "all";

  return (
    <Layout>
      <div className="space-y-7">
        {/* ページ見出し */}
        <section className="bg-white border border-cream-300 rounded-xl p-6 shadow-[0_1px_3px_rgba(65,30,8,0.05)] space-y-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-brand-900 flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-brand-700" />
              教材総覧
            </h1>
            <p className="text-xs sm:text-sm text-ink-600 mt-1">
              順番に進めていく「連続講座」と、知りたいテーマごとに個別に読める「単体記事」を、カテゴリや難易度から探すことができます。
            </p>
          </div>

          {/* 絞り込みコントロール */}
          <div className="space-y-3 pt-2 border-t border-cream-200">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "all", label: "すべて表示" },
                  { id: "courses", label: `連続講座（全${LESSONS.length}講）` },
                  { id: "articles", label: `単体記事（${ARTICLES.length}件）` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    activeTab === tab.id
                      ? "bg-brand-700 text-white"
                      : "bg-cream-100 text-ink-700 hover:bg-brand-100"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
              <div className="sm:col-span-6 relative">
                <Search className="w-4 h-4 text-ink-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => handleQueryChange(e.target.value)}
                  placeholder="キーワード（例：配色、Canva、PREP法）"
                  className="w-full pl-9 pr-3 py-2 text-sm border border-cream-300 rounded-lg bg-cream-50 focus:bg-white focus:outline-none focus:border-brand-500"
                />
              </div>

              <div className="sm:col-span-4">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-cream-300 rounded-lg bg-white focus:outline-none focus:border-brand-500"
                >
                  <option value="all">すべてのカテゴリ</option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <select
                  value={selectedLevel}
                  onChange={(e) =>
                    setSelectedLevel(e.target.value as "all" | DifficultyLevel)
                  }
                  className="w-full px-3 py-2 text-sm border border-cream-300 rounded-lg bg-white focus:outline-none focus:border-brand-500"
                >
                  <option value="all">全難易度</option>
                  <option value="基礎">基礎</option>
                  <option value="実践">実践</option>
                  <option value="応用">応用</option>
                </select>
              </div>
            </div>

            {isFiltering && (
              <div className="flex items-center justify-between text-xs text-ink-500 bg-cream-50 px-3 py-2 rounded-lg">
                <span className="flex items-center gap-1.5">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-brand-600" />
                  絞り込み結果：講座 {filteredLessons.length}講 ／ 単体記事{" "}
                  {filteredArticles.length}件
                </span>
                <button
                  type="button"
                  onClick={() => {
                    handleQueryChange("");
                    setSelectedCategory("all");
                    setSelectedLevel("all");
                  }}
                  className="text-brand-700 font-bold hover:underline cursor-pointer"
                >
                  条件をリセット
                </button>
              </div>
            )}
          </div>
        </section>

        {/* 連続講座エリア */}
        {(activeTab === "all" || activeTab === "courses") && (
          <section className="space-y-4">
            <h2 className="text-base sm:text-lg font-extrabold text-brand-900 border-b-2 border-brand-700 pb-2 flex items-center gap-2">
              <Layers className="w-5 h-5 text-brand-700" />
              連続講座
            </h2>

            {!isFiltering &&
              COURSES.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  progress={getCourseProgressSummary(
                    course.id,
                    getLessonsByCourseId(course.id)
                  )}
                />
              ))}

            {/* 講座の各講一覧 */}
            <div className="bg-white border border-cream-300 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-brand-800">
                  「プレゼンテーションをつくろう！」各講一覧（{filteredLessons.length}講）
                </h3>
                <Link
                  to="/courses/presentation-basics"
                  className="text-xs font-bold text-brand-600 hover:underline"
                >
                  講座トップを見る →
                </Link>
              </div>

              {filteredLessons.length === 0 ? (
                <p className="text-sm text-ink-500 py-6 text-center">
                  条件に一致する講座パートが見つかりませんでした。
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {filteredLessons.map((lesson) => {
                    const progress =
                      store.lessons[`${lesson.courseId}/${lesson.id}`]
                        ?.progress ?? 0;
                    const thumb = resolveAssetUrl(lesson.thumbnail);
                    return (
                      <Link
                        key={lesson.id}
                        to={`/courses/${lesson.courseId}/lessons/${lesson.id}`}
                        className="group border border-cream-300 hover:border-brand-500 rounded-lg overflow-hidden bg-cream-50/40 hover:bg-white transition-all flex flex-col"
                      >
                        <div className="relative aspect-video bg-brand-800 overflow-hidden">
                          {thumb && (
                            <img
                              src={thumb}
                              alt={lesson.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          )}
                          <span
                            className={`absolute top-2 left-2 text-[11px] font-bold px-2 py-0.5 rounded shadow-xs ${
                              lesson.lessonType === "extra"
                                ? "bg-brand-500 text-white"
                                : "bg-brand-800 text-white"
                            }`}
                          >
                            {lesson.label}
                          </span>
                          {progress > 0 && (
                            <span
                              className={`absolute bottom-2 right-2 text-[11px] font-bold px-2 py-0.5 rounded flex items-center gap-1 ${
                                progress >= 100
                                  ? "bg-leaf-600 text-white"
                                  : "bg-white/95 text-brand-800"
                              }`}
                            >
                              {progress >= 100 ? (
                                <>
                                  <CheckCircle2 className="w-3 h-3" />
                                  完了
                                </>
                              ) : (
                                `${progress}%`
                              )}
                            </span>
                          )}
                        </div>
                        <div className="p-3.5 space-y-1.5 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center gap-1.5 text-[11px] text-ink-500 mb-1">
                              <span className="bg-brand-100 text-brand-800 font-bold px-1.5 py-0.5 rounded">
                                {getCategoryName(lesson.category)}
                              </span>
                              <span className="bg-cream-200 text-ink-700 font-medium px-1.5 py-0.5 rounded">
                                {lesson.level}
                              </span>
                              <span className="inline-flex items-center gap-0.5 ml-auto">
                                <Clock className="w-3 h-3" />
                                {lesson.readTime}
                              </span>
                            </div>
                            <h4 className="text-sm font-bold text-ink-900 group-hover:text-brand-600 leading-snug">
                              {lesson.title}
                            </h4>
                          </div>
                          <p className="text-xs text-ink-500 line-clamp-2">
                            {lesson.summary}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        )}

        {/* 単体記事エリア */}
        {(activeTab === "all" || activeTab === "articles") && (
          <section className="space-y-4">
            <h2 className="text-base sm:text-lg font-extrabold text-brand-900 border-b-2 border-brand-700 pb-2 flex items-center gap-2">
              <FileText className="w-5 h-5 text-brand-700" />
              単体記事（{filteredArticles.length}件）
            </h2>

            {filteredArticles.length === 0 ? (
              <div className="bg-white border border-cream-300 rounded-xl p-8 text-center text-sm text-ink-500">
                条件に一致する単体記事が見つかりませんでした。
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {filteredArticles.map((article) => (
                  <ArticleCard
                    key={article.id}
                    article={article}
                    progress={store.articles[article.id]?.progress ?? 0}
                  />
                ))}
              </div>
            )}
          </section>
        )}
      </div>
    </Layout>
  );
};
