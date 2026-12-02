import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  MessageSquare,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  FileText,
  Layers,
} from "../components/Icons";
import { Layout } from "../components/Layout";
import { CourseCard } from "../components/CourseCard";
import { ArticleCard } from "../components/ArticleCard";
import { COURSES } from "../content/courses";
import { ARTICLES, getLessonsByCourseId } from "../utils/contentLoader";
import {
  getCourseProgressSummary,
  loadLearningStore,
  type LearningStore,
} from "../utils/storage";

const ARTICLES_PER_PAGE = 4;

export const HomePage = () => {
  const [store, setStore] = useState<LearningStore>(() => loadLearningStore());
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setStore(loadLearningStore());
  }, []);

  const totalPages = Math.max(1, Math.ceil(ARTICLES.length / ARTICLES_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ARTICLES_PER_PAGE;
  const paginatedArticles = ARTICLES.slice(
    startIndex,
    startIndex + ARTICLES_PER_PAGE
  );

  return (
    <Layout>
      <div className="space-y-9">
        {/* コンパクトなウェルカム案内 */}
        <section className="bg-white border border-cream-300 rounded-xl p-6 shadow-[0_1px_4px_rgba(65,30,8,0.05)] relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-brand-50 pointer-events-none" />
          <div className="relative z-10 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-brand-100 text-brand-800 px-3 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              中高生・大学生のための無料プレゼン学習サイト
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-brand-900 leading-snug">
              人に伝わるプレゼンを、自分のペースで学んでいく場所です。
            </h1>
            <p className="text-xs sm:text-sm text-ink-600 leading-relaxed max-w-2xl">
              Canvaやドキュメントなど無料で使えるツールを用いて、<strong>デザイン力・プレゼン力・リサーチ力・論理的思考力</strong>の4つの基礎スキルを順番に学べます。学習の進行状況はブラウザ内に自動で記録されるため、いつでも途中から再開できます。
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <Link
                to="/courses"
                className="bg-brand-700 hover:bg-brand-600 text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-lg inline-flex items-center gap-1.5 transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                教材をすべて見る
              </Link>
              <Link
                to="/community"
                className="bg-cream-100 hover:bg-brand-100 text-brand-800 border border-cream-300 text-xs sm:text-sm font-bold px-4 py-2.5 rounded-lg inline-flex items-center gap-1.5 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                コミュニティで質問・共有する
              </Link>
            </div>
          </div>
        </section>

        {/* 連続講座（コース）セクション */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b-2 border-brand-700 pb-2">
            <h2 className="text-base sm:text-lg font-extrabold text-brand-900 flex items-center gap-2">
              <Layers className="w-5 h-5 text-brand-700" />
              連続講座（ステップ形式で学ぶ）
            </h2>
            <Link
              to="/courses"
              className="text-xs font-bold text-brand-600 hover:text-brand-800 inline-flex items-center gap-0.5"
            >
              教材総覧へ
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-4">
            {COURSES.map((course) => {
              const lessons = getLessonsByCourseId(course.id);
              const progress = getCourseProgressSummary(course.id, lessons);
              return (
                <CourseCard
                  key={course.id}
                  course={course}
                  progress={progress}
                />
              );
            })}
          </div>
        </section>

        {/* 単体記事セクション：モックアップ準拠の2列グリッド＋丸型ページネーション */}
        <section className="space-y-5">
          <div className="flex items-center justify-between border-b-2 border-brand-700 pb-2">
            <h2 className="text-base sm:text-lg font-extrabold text-brand-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-brand-700" />
              新着・おすすめ単体記事
            </h2>
            <span className="text-xs text-ink-500 font-medium">
              全{ARTICLES.length}件
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {paginatedArticles.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                progress={store.articles[article.id]?.progress ?? 0}
              />
            ))}
          </div>

          {/* 丸型ページネーション（モックアップ忠実再現） */}
          {totalPages > 1 && (
            <nav
              aria-label="記事一覧のページネーション"
              className="flex items-center justify-center gap-2.5 pt-2"
            >
              {safePage > 1 && (
                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  aria-label="前のページ"
                  className="w-10 h-10 rounded-full bg-white border border-cream-300 text-brand-800 hover:bg-brand-50 flex items-center justify-center shadow-xs transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
              )}

              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (pageNum) => {
                  const isActive = pageNum === safePage;
                  return (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-10 h-10 rounded-full text-sm font-bold flex items-center justify-center transition-colors cursor-pointer ${
                        isActive
                          ? "bg-brand-700 text-white shadow-sm"
                          : "bg-white border border-cream-300 text-ink-700 hover:bg-brand-50 hover:text-brand-800"
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                }
              )}

              {safePage < totalPages && (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  aria-label="次のページ"
                  className="w-10 h-10 rounded-full bg-white border border-cream-300 text-brand-800 hover:bg-brand-50 flex items-center justify-center shadow-xs transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </nav>
          )}
        </section>
      </div>
    </Layout>
  );
};
