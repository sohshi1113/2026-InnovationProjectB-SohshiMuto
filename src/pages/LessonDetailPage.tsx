import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  CheckCircle2,
  Circle,
  Clock,
  ArrowLeft,
  ArrowRight,
  ListOrdered,
  MessageSquare,
  ExternalLink,
  Award,
} from "../components/Icons";
import { Layout } from "../components/Layout";
import { MarkdownBody } from "../components/MarkdownBody";
import { getCategoryName, getCourseById } from "../content/courses";
import {
  getLessonById,
  getLessonsByCourseId,
  resolveAssetUrl,
} from "../utils/contentLoader";
import {
  getLessonProgressEntry,
  markLessonComplete,
  toggleLessonSection,
  type ContentProgressEntry,
} from "../utils/storage";
import { SITE_CONFIG } from "../config/site";

export const LessonDetailPage = () => {
  const { courseId, lessonId } = useParams<{
    courseId: string;
    lessonId: string;
  }>();

  const course = courseId ? getCourseById(courseId) : undefined;
  const lesson =
    courseId && lessonId ? getLessonById(courseId, lessonId) : undefined;
  const allLessons = courseId ? getLessonsByCourseId(courseId) : [];

  const [entry, setEntry] = useState<ContentProgressEntry>({
    progress: 0,
    completedSections: [],
    updatedAt: "",
  });

  useEffect(() => {
    if (courseId && lessonId) {
      setEntry(getLessonProgressEntry(courseId, lessonId));
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [courseId, lessonId]);

  if (!course || !lesson) {
    return (
      <Layout>
        <div className="bg-white border border-cream-300 rounded-xl p-8 text-center space-y-4">
          <h1 className="text-lg font-bold text-brand-900">
            指定された講座ページが見つかりませんでした
          </h1>
          <Link
            to="/courses"
            className="text-sm font-bold text-brand-600 hover:underline inline-block"
          >
            ← 教材総覧に戻る
          </Link>
        </div>
      </Layout>
    );
  }

  const currentIdx = allLessons.findIndex((l) => l.id === lesson.id);
  const prevLesson = currentIdx > 0 ? allLessons[currentIdx - 1] : undefined;
  const nextLesson =
    currentIdx >= 0 && currentIdx < allLessons.length - 1
      ? allLessons[currentIdx + 1]
      : undefined;

  const thumbUrl = resolveAssetUrl(lesson.thumbnail);
  const totalSections = lesson.sections.length;

  const handleToggleSection = (idx: number) => {
    const updated = toggleLessonSection(
      course.id,
      lesson.id,
      idx,
      totalSections
    );
    setEntry(updated);
  };

  const handleMarkComplete = () => {
    const updated = markLessonComplete(course.id, lesson.id, totalSections);
    setEntry(updated);
  };

  return (
    <Layout>
      <article className="bg-white border border-cream-300 rounded-xl overflow-hidden shadow-[0_2px_6px_rgba(65,30,8,0.05)]">
        {/* 上部ヘッダー */}
        <div className="p-6 sm:p-8 border-b border-cream-200 space-y-4">
          <nav className="flex flex-wrap items-center gap-1.5 text-xs text-ink-500">
            <Link to="/" className="hover:text-brand-700">
              ホーム
            </Link>
            <span>/</span>
            <Link to={`/courses/${course.id}`} className="hover:text-brand-700">
              {course.title}
            </Link>
            <span>/</span>
            <span className="text-brand-800 font-bold">{lesson.label}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span
              className={`font-bold px-2.5 py-0.5 rounded ${
                lesson.lessonType === "extra"
                  ? "bg-brand-100 text-brand-800"
                  : "bg-brand-700 text-white"
              }`}
            >
              {lesson.label}（STEP {currentIdx + 1} / {allLessons.length}）
            </span>
            <Link
              to={`/category/${lesson.category}`}
              className="bg-cream-200 hover:bg-brand-100 text-brand-800 font-bold px-2.5 py-0.5 rounded transition-colors"
            >
              {getCategoryName(lesson.category)}
            </Link>
            <span className="text-ink-500">難易度：{lesson.level}</span>
            <span className="text-ink-400 inline-flex items-center gap-1 ml-auto">
              <Clock className="w-3.5 h-3.5" />
              目安 {lesson.readTime}
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl font-extrabold text-brand-900 leading-snug">
            {lesson.title}
          </h1>

          {/* 進捗バー */}
          <div className="bg-cream-50 border border-cream-200 rounded-lg p-3.5 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-ink-700">
                この講の学習進捗（{entry.completedSections.length} /{" "}
                {totalSections} セクション完了）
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

          {thumbUrl && (
            <div className="rounded-lg overflow-hidden border border-cream-200 aspect-video max-w-2xl mx-auto">
              <img
                src={thumbUrl}
                alt={lesson.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>

        {/* 本文エリア */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* 導入文 */}
          {lesson.introMarkdown && (
            <div className="bg-cream-50 border border-cream-200 rounded-lg p-5">
              <MarkdownBody content={lesson.introMarkdown} />
            </div>
          )}

          {/* 目次 */}
          {lesson.sections.length > 0 && (
            <nav className="border border-cream-300 rounded-lg p-4 bg-white">
              <p className="text-xs font-extrabold text-brand-800 flex items-center gap-1.5 mb-2.5">
                <ListOrdered className="w-4 h-4" />
                この講の目次
              </p>
              <ul className="space-y-1.5 text-sm">
                {lesson.sections.map((sec, idx) => {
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
                        <span className={done ? "text-leaf-700 font-medium" : ""}>
                          {sec.heading}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          )}

          {/* セクションごとの本文＋進捗チェック */}
          <div className="space-y-8">
            {lesson.sections.map((sec, idx) => {
              const isDone = entry.completedSections.includes(idx);
              return (
                <section
                  key={sec.id}
                  id={sec.id}
                  className="scroll-mt-20 space-y-3"
                >
                  <MarkdownBody content={`## ${sec.heading}\n\n${sec.content}`} />

                  <div className="pt-1 flex justify-end">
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
                          このセクションは理解済み ✓
                        </>
                      ) : (
                        <>
                          <Circle className="w-4 h-4 text-ink-400" />
                          ここまで理解したことを記録する
                        </>
                      )}
                    </button>
                  </div>
                </section>
              );
            })}
          </div>

          {/* 実践ツール＆完了アクション */}
          <div className="border-t border-cream-200 pt-6 space-y-4">
            <div className="bg-brand-50 border border-brand-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm font-extrabold text-brand-900 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-brand-700" />
                  {entry.progress >= 100
                    ? "この講の学習が完了しました！"
                    : "最後まで読み終えたら完了を記録しよう"}
                </p>
                <p className="text-xs text-ink-600">
                  記録するとマイページの進捗バーと4スキルグラフに自動反映されます。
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
                {entry.progress >= 100 ? "学習完了済み" : "この講を完了にする"}
              </button>
            </div>

            {/* 補助リンク（Canva / コミュニティ質問） */}
            <div className="flex flex-wrap gap-3 text-xs">
              <a
                href={SITE_CONFIG.links.canvaUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 bg-white border border-cream-300 hover:border-brand-500 text-brand-800 font-bold px-3.5 py-2 rounded-lg transition-colors"
              >
                Canvaを開いて実践してみる
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <Link
                to="/community"
                className="inline-flex items-center gap-1.5 bg-white border border-cream-300 hover:border-brand-500 text-brand-800 font-bold px-3.5 py-2 rounded-lg transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                わからなかった点をコミュニティで質問する
              </Link>
            </div>
          </div>

          {/* 前講・次講ナビゲーション */}
          <div className="border-t border-cream-200 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {prevLesson ? (
              <Link
                to={`/courses/${course.id}/lessons/${prevLesson.id}`}
                className="border border-cream-300 hover:border-brand-500 rounded-lg p-3.5 flex items-center gap-3 hover:bg-cream-50 transition-colors"
              >
                <ArrowLeft className="w-4 h-4 text-brand-700 shrink-0" />
                <div className="min-w-0">
                  <span className="text-[11px] text-ink-400 block">
                    前の講（{prevLesson.label}）
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-ink-900 truncate block">
                    {prevLesson.title}
                  </span>
                </div>
              </Link>
            ) : (
              <Link
                to={`/courses/${course.id}`}
                className="border border-cream-300 hover:border-brand-500 rounded-lg p-3.5 flex items-center gap-3 hover:bg-cream-50 transition-colors"
              >
                <ArrowLeft className="w-4 h-4 text-brand-700 shrink-0" />
                <div className="min-w-0">
                  <span className="text-[11px] text-ink-400 block">
                    カリキュラムに戻る
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-ink-900 truncate block">
                    {course.title} トップ
                  </span>
                </div>
              </Link>
            )}

            {nextLesson ? (
              <Link
                to={`/courses/${course.id}/lessons/${nextLesson.id}`}
                className="border border-brand-300 bg-brand-50/70 hover:bg-brand-100/70 rounded-lg p-3.5 flex items-center justify-end gap-3 text-right transition-colors"
              >
                <div className="min-w-0">
                  <span className="text-[11px] text-brand-600 font-bold block">
                    次の講へ進む（{nextLesson.label}）
                  </span>
                  <span className="text-xs sm:text-sm font-extrabold text-brand-900 truncate block">
                    {nextLesson.title}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-brand-700 shrink-0" />
              </Link>
            ) : (
              <Link
                to="/mypage"
                className="border border-leaf-200 bg-leaf-50 hover:bg-leaf-50/80 rounded-lg p-3.5 flex items-center justify-end gap-3 text-right transition-colors"
              >
                <div className="min-w-0">
                  <span className="text-[11px] text-leaf-700 font-bold block">
                    全講到達！
                  </span>
                  <span className="text-xs sm:text-sm font-extrabold text-leaf-700 truncate block">
                    マイページで成長を確認する
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-leaf-700 shrink-0" />
              </Link>
            )}
          </div>
        </div>
      </article>
    </Layout>
  );
};
