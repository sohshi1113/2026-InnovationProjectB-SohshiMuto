import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Layers,
  Users,
  Sparkles,
  BookOpen,
} from "../components/Icons";
import { Layout } from "../components/Layout";
import { getCategoryName, getCourseById } from "../content/courses";
import { getLessonsByCourseId, resolveAssetUrl } from "../utils/contentLoader";
import {
  getCourseProgressSummary,
  loadLearningStore,
  type LearningStore,
} from "../utils/storage";

export const CourseDetailPage = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const course = courseId ? getCourseById(courseId) : undefined;
  const [store, setStore] = useState<LearningStore>(() => loadLearningStore());

  useEffect(() => {
    setStore(loadLearningStore());
  }, [courseId]);

  if (!course) {
    return (
      <Layout>
        <div className="bg-white border border-cream-300 rounded-xl p-8 text-center space-y-4">
          <h1 className="text-lg font-bold text-brand-900">
            講座が見つかりませんでした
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

  const lessons = getLessonsByCourseId(course.id);
  const summary = getCourseProgressSummary(course.id, lessons);
  const thumbUrl = resolveAssetUrl(course.thumbnail);
  const hasStarted = summary.completedCount > 0 || summary.inProgressCount > 0;

  return (
    <Layout>
      <div className="space-y-6">
        {/* パンくず */}
        <nav className="flex items-center gap-2 text-xs text-ink-500">
          <Link to="/" className="hover:text-brand-700">
            ホーム
          </Link>
          <span>/</span>
          <Link to="/courses" className="hover:text-brand-700">
            教材総覧
          </Link>
          <span>/</span>
          <span className="text-brand-800 font-bold">{course.title}</span>
        </nav>

        {/* 講座ヒーローカード */}
        <section className="bg-white border border-cream-300 rounded-xl overflow-hidden shadow-[0_2px_6px_rgba(65,30,8,0.06)]">
          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-5 relative aspect-video md:aspect-auto bg-brand-800">
              {thumbUrl && (
                <img
                  src={thumbUrl}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
              )}
              <span className="absolute top-3 left-3 bg-brand-800/90 text-white text-xs font-bold px-3 py-1 rounded-full inline-flex items-center gap-1">
                <Layers className="w-3.5 h-3.5" />
                連続講座・全{lessons.length}講
              </span>
            </div>

            <div className="md:col-span-7 p-6 space-y-4">
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-brand-900">
                  {course.title}
                </h1>
                <p className="text-xs sm:text-sm font-bold text-brand-500 mt-1">
                  {course.subtitle}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-ink-600 leading-relaxed">
                {course.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs bg-cream-50 border border-cream-200 rounded-lg p-3">
                <div className="flex items-start gap-1.5 text-ink-700">
                  <Users className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>対象：</strong>
                    {course.targetAudience}
                  </span>
                </div>
                <div className="flex items-start gap-1.5 text-ink-700">
                  <Clock className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>目安：</strong>
                    {course.estimatedTime}
                  </span>
                </div>
              </div>

              {/* 進捗バー＋開始ボタン */}
              <div className="space-y-2.5 pt-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-ink-700">
                    コース進捗：{summary.completedCount} / {summary.totalCount}{" "}
                    講完了
                  </span>
                  <span className="font-extrabold text-brand-700">
                    {summary.percent}%
                  </span>
                </div>
                <div className="w-full h-2.5 bg-cream-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      summary.percent >= 100 ? "bg-leaf-600" : "bg-brand-600"
                    }`}
                    style={{ width: `${summary.percent}%` }}
                  />
                </div>

                {summary.nextLesson && (
                  <div className="pt-1">
                    <Link
                      to={`/courses/${course.id}/lessons/${summary.nextLesson.id}`}
                      className="bg-brand-700 hover:bg-brand-600 text-white text-sm font-bold px-5 py-2.5 rounded-lg inline-flex items-center gap-2 transition-colors"
                    >
                      <BookOpen className="w-4 h-4" />
                      {hasStarted
                        ? `続きから再開する（${summary.nextLesson.label}）`
                        : "第1回（基礎教材）から学習を始める"}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 全10講カリキュラム一覧 */}
        <section className="bg-white border border-cream-300 rounded-xl p-6 space-y-4">
          <div className="border-b border-cream-200 pb-3 flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-extrabold text-brand-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-brand-600" />
              カリキュラム一覧（おすすめ学習順）
            </h2>
            <span className="text-xs text-ink-500">
              上から順番に進めると効果的です
            </span>
          </div>

          <ol className="space-y-3">
            {lessons.map((lesson, idx) => {
              const progress =
                store.lessons[`${course.id}/${lesson.id}`]?.progress ?? 0;
              const isCompleted = progress >= 100;
              const thumb = resolveAssetUrl(lesson.thumbnail);

              return (
                <li key={lesson.id}>
                  <Link
                    to={`/courses/${course.id}/lessons/${lesson.id}`}
                    className={`group flex flex-col sm:flex-row gap-4 p-4 rounded-xl border transition-all ${
                      isCompleted
                        ? "border-leaf-200 bg-leaf-50/40 hover:border-leaf-600"
                        : "border-cream-300 bg-cream-50/30 hover:bg-white hover:border-brand-500"
                    }`}
                  >
                    {/* サムネイル小 */}
                    <div className="sm:w-40 aspect-video rounded-lg overflow-hidden bg-brand-800 shrink-0 relative">
                      {thumb && (
                        <img
                          src={thumb}
                          alt={lesson.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      )}
                      <span className="absolute top-1.5 left-1.5 bg-brand-900/85 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                        STEP {idx + 1}
                      </span>
                    </div>

                    {/* テキスト情報 */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5 text-[11px] mb-1">
                          <span
                            className={`font-bold px-2 py-0.5 rounded ${
                              lesson.lessonType === "extra"
                                ? "bg-brand-100 text-brand-700"
                                : "bg-brand-700 text-white"
                            }`}
                          >
                            {lesson.label}
                          </span>
                          <span className="bg-cream-200 text-ink-700 font-medium px-2 py-0.5 rounded">
                            {getCategoryName(lesson.category)}
                          </span>
                          <span className="text-ink-500">
                            難易度：{lesson.level}
                          </span>
                          <span className="text-ink-400 inline-flex items-center gap-0.5 ml-auto">
                            <Clock className="w-3 h-3" />
                            {lesson.readTime}
                          </span>
                        </div>

                        <h3 className="text-sm sm:text-base font-extrabold text-ink-900 group-hover:text-brand-600 transition-colors">
                          {lesson.title}
                        </h3>
                        <p className="text-xs text-ink-600 mt-1 line-clamp-2">
                          {lesson.summary}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <div className="flex items-center gap-2 flex-1 max-w-xs">
                          <div className="flex-1 h-1.5 bg-cream-200 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                isCompleted ? "bg-leaf-600" : "bg-brand-600"
                              }`}
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                          <span
                            className={`text-[11px] font-bold shrink-0 ${
                              isCompleted ? "text-leaf-700" : "text-ink-500"
                            }`}
                          >
                            {isCompleted ? (
                              <span className="inline-flex items-center gap-0.5">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                完了
                              </span>
                            ) : progress > 0 ? (
                              `${progress}%`
                            ) : (
                              "未着手"
                            )}
                          </span>
                        </div>

                        <span className="text-xs font-bold text-brand-700 group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1 ml-3">
                          {isCompleted
                            ? "復習する"
                            : progress > 0
                            ? "続きを学ぶ"
                            : "学ぶ"}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>
      </div>
    </Layout>
  );
};
