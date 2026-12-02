import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  CheckCircle2,
  Circle,
  Clock,
  ListOrdered,
  Layers,
  ArrowRight,
  Award,
} from "../components/Icons";
import { Layout } from "../components/Layout";
import { MarkdownBody } from "../components/MarkdownBody";
import { getCategoryName, getCourseById } from "../content/courses";
import { getArticleById } from "../utils/contentLoader";
import {
  getArticleProgressEntry,
  markArticleComplete,
  toggleArticleSection,
  type ContentProgressEntry,
} from "../utils/storage";

export const ArticleDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const article = id ? getArticleById(id) : undefined;

  const [entry, setEntry] = useState<ContentProgressEntry>({
    progress: 0,
    completedSections: [],
    updatedAt: "",
  });

  useEffect(() => {
    if (article) {
      setEntry(getArticleProgressEntry(article.id));
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [article]);

  if (!article) {
    return (
      <Layout>
        <div className="bg-white border border-cream-300 rounded-xl p-8 text-center space-y-4">
          <h1 className="text-lg font-bold text-brand-900">
            記事が見つかりませんでした
          </h1>
          <Link
            to="/"
            className="text-sm font-bold text-brand-600 hover:underline inline-block"
          >
            ← ホームに戻る
          </Link>
        </div>
      </Layout>
    );
  }

  const totalSections = article.sections.length;
  const relatedCourse = article.relatedCourseId
    ? getCourseById(article.relatedCourseId)
    : undefined;

  const handleToggleSection = (idx: number) => {
    setEntry(toggleArticleSection(article.id, idx, totalSections));
  };

  const handleMarkComplete = () => {
    setEntry(markArticleComplete(article.id, totalSections));
  };

  return (
    <Layout>
      <article className="bg-white border border-cream-300 rounded-xl p-6 sm:p-8 space-y-6 shadow-[0_2px_6px_rgba(65,30,8,0.05)]">
        {/* ヘッダー */}
        <div className="border-b border-cream-200 pb-5 space-y-3">
          <nav className="flex flex-wrap items-center gap-1.5 text-xs text-ink-500">
            <Link to="/" className="hover:text-brand-700">
              ホーム
            </Link>
            <span>/</span>
            <Link
              to={`/category/${article.category}`}
              className="hover:text-brand-700"
            >
              {getCategoryName(article.category)}
            </Link>
          </nav>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="bg-brand-100 text-brand-800 font-bold px-2.5 py-0.5 rounded">
              単体記事
            </span>
            <span className="bg-cream-200 text-ink-700 font-medium px-2.5 py-0.5 rounded">
              難易度：{article.level}
            </span>
            <span className="text-ink-400">公開日: {article.date}</span>
            <span className="text-ink-400 inline-flex items-center gap-1 ml-auto">
              <Clock className="w-3.5 h-3.5" />
              {article.readTime}
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl font-extrabold text-brand-900 leading-snug">
            {article.title}
          </h1>

          {/* 進捗バー */}
          <div className="bg-cream-50 border border-cream-200 rounded-lg p-3 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-ink-700">
                現在の読了度（{entry.completedSections.length} / {totalSections}{" "}
                セクション）
              </span>
              <span
                className={`font-extrabold ${
                  entry.progress >= 100 ? "text-leaf-700" : "text-brand-700"
                }`}
              >
                {entry.progress}%
              </span>
            </div>
            <div className="w-full h-2 bg-cream-200 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  entry.progress >= 100 ? "bg-leaf-600" : "bg-brand-600"
                }`}
                style={{ width: `${entry.progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* 導入 */}
        {article.introMarkdown && (
          <div className="bg-cream-50 border border-cream-200 rounded-lg p-4">
            <MarkdownBody content={article.introMarkdown} />
          </div>
        )}

        {/* 目次 */}
        {article.sections.length > 0 && (
          <nav className="border border-cream-300 rounded-lg p-4 bg-white">
            <p className="text-xs font-extrabold text-brand-800 flex items-center gap-1.5 mb-2">
              <ListOrdered className="w-4 h-4" />
              目次
            </p>
            <ul className="space-y-1.5 text-sm">
              {article.sections.map((sec, idx) => {
                const done = entry.completedSections.includes(idx);
                return (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="inline-flex items-center gap-2 text-ink-700 hover:text-brand-600 transition-colors"
                    >
                      {done ? (
                        <CheckCircle2 className="w-4 h-4 text-leaf-600 shrink-0" />
                      ) : (
                        <Circle className="w-4 h-4 text-cream-300 shrink-0" />
                      )}
                      <span>{sec.heading}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}

        {/* 本文セクション */}
        <div className="space-y-8">
          {article.sections.map((sec, idx) => {
            const isDone = entry.completedSections.includes(idx);
            return (
              <section
                key={sec.id}
                id={sec.id}
                className="scroll-mt-20 space-y-3"
              >
                <MarkdownBody content={`## ${sec.heading}\n\n${sec.content}`} />
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => handleToggleSection(idx)}
                    className={`text-xs font-bold px-3.5 py-2 rounded-lg border inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                      isDone
                        ? "bg-leaf-50 border-leaf-200 text-leaf-700"
                        : "bg-cream-50 border-cream-300 text-ink-700 hover:border-brand-500 hover:text-brand-700"
                    }`}
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-leaf-600" />
                        学習済み ✓
                      </>
                    ) : (
                      <>
                        <Circle className="w-4 h-4 text-ink-400" />
                        ここまで読んだことを記録する
                      </>
                    )}
                  </button>
                </div>
              </section>
            );
          })}
        </div>

        {/* 読了ボタン */}
        <div className="bg-brand-50 border border-brand-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-extrabold text-brand-900 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-brand-700" />
              {entry.progress >= 100
                ? "この記事を読了しました！"
                : "読み終えたら読了を記録しよう"}
            </p>
            <p className="text-xs text-ink-600 mt-0.5">
              マイページからいつでも復習できます。
            </p>
          </div>
          <button
            type="button"
            onClick={handleMarkComplete}
            disabled={entry.progress >= 100}
            className={`px-5 py-2.5 rounded-lg text-sm font-bold inline-flex items-center justify-center gap-1.5 shrink-0 transition-colors ${
              entry.progress >= 100
                ? "bg-leaf-600 text-white cursor-default"
                : "bg-brand-700 hover:bg-brand-600 text-white cursor-pointer"
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {entry.progress >= 100 ? "読了済み" : "この記事を読了にする"}
          </button>
        </div>

        {/* 関連する連続講座への導線 */}
        {relatedCourse && (
          <div className="border border-cream-300 bg-cream-50 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <span className="text-[11px] font-bold text-brand-600 inline-flex items-center gap-1">
                <Layers className="w-3.5 h-3.5" />
                体系的に学ぶなら連続講座もおすすめ
              </span>
              <p className="text-sm font-extrabold text-brand-900">
                {relatedCourse.title}
              </p>
            </div>
            <Link
              to={`/courses/${relatedCourse.id}`}
              className="bg-brand-700 hover:bg-brand-600 text-white text-xs font-bold px-4 py-2 rounded-lg inline-flex items-center gap-1 shrink-0 transition-colors"
            >
              講座を見る
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        {/* 下部リンク */}
        <div className="border-t border-cream-200 pt-5 flex items-center justify-between text-xs sm:text-sm">
          <Link to="/" className="text-ink-600 hover:text-brand-700 font-medium">
            ← ホームに戻る
          </Link>
          <Link
            to="/mypage"
            className="font-bold text-brand-700 hover:underline"
          >
            マイページで全体の進捗を見る →
          </Link>
        </div>
      </article>
    </Layout>
  );
};
