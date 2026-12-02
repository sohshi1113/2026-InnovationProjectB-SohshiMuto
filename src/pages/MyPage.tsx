import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  User,
  TrendingUp,
  BookOpen,
  CheckCircle2,
  ArrowRight,
  Search,
  Sparkles,
  Layers,
  FileText,
} from "../components/Icons";
import { Layout } from "../components/Layout";
import { CATEGORIES, COURSES, getCategoryName } from "../content/courses";
import {
  ARTICLES,
  LESSONS,
  getLessonsByCourseId,
} from "../utils/contentLoader";
import {
  getCourseProgressSummary,
  getSkillProgressSummaries,
  loadLearningStore,
  type LearningStore,
} from "../utils/storage";

export const MyPage = () => {
  const [store, setStore] = useState<LearningStore>(() => loadLearningStore());
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    setStore(loadLearningStore());
  }, []);

  const skillSummaries = getSkillProgressSummaries();

  const totalItems = LESSONS.length + ARTICLES.length;
  const completedLessonsCount = LESSONS.filter(
    (l) => (store.lessons[`${l.courseId}/${l.id}`]?.progress ?? 0) >= 100
  ).length;
  const completedArticlesCount = ARTICLES.filter(
    (a) => (store.articles[a.id]?.progress ?? 0) >= 100
  ).length;
  const completedTotal = completedLessonsCount + completedArticlesCount;
  const overallPercent =
    totalItems > 0 ? Math.round((completedTotal / totalItems) * 100) : 0;

  // 進行中または学習履歴のある講・記事
  const activeLessons = LESSONS.map((lesson) => ({
    lesson,
    entry: store.lessons[`${lesson.courseId}/${lesson.id}`],
  }))
    .filter((item) => (item.entry?.progress ?? 0) > 0)
    .sort((a, b) =>
      (b.entry?.updatedAt ?? "").localeCompare(a.entry?.updatedAt ?? "")
    );

  const activeArticles = ARTICLES.map((article) => ({
    article,
    entry: store.articles[article.id],
  }))
    .filter((item) => (item.entry?.progress ?? 0) > 0)
    .sort((a, b) =>
      (b.entry?.updatedAt ?? "").localeCompare(a.entry?.updatedAt ?? "")
    );

  // さがす機能（講＋記事を横断検索）
  const q = searchQuery.trim().toLowerCase();
  const searchableItems = [
    ...LESSONS.map((l) => ({
      id: `lesson-${l.id}`,
      kind: l.label,
      isCourse: true,
      title: l.title,
      summary: l.summary,
      category: l.category,
      to: `/courses/${l.courseId}/lessons/${l.id}`,
      progress: store.lessons[`${l.courseId}/${l.id}`]?.progress ?? 0,
    })),
    ...ARTICLES.map((a) => ({
      id: `article-${a.id}`,
      kind: "単体記事",
      isCourse: false,
      title: a.title,
      summary: a.summary,
      category: a.category,
      to: `/articles/${a.id}`,
      progress: store.articles[a.id]?.progress ?? 0,
    })),
  ].filter((item) => {
    const matchCategory =
      selectedCategory === "all" || item.category === selectedCategory;
    const matchQuery =
      q === "" ||
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.kind.toLowerCase().includes(q);
    return matchCategory && matchQuery;
  });

  const recommendedLessons = LESSONS.filter((l) => l.isRecommended).slice(0, 4);

  return (
    <Layout>
      <div className="space-y-7">
        {/* ヘッダー＆全体成長サマリー */}
        <section className="bg-white border border-cream-300 rounded-xl p-6 shadow-[0_1px_4px_rgba(65,30,8,0.05)] space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-brand-900 flex items-center gap-2">
                <User className="w-6 h-6 text-brand-700" />
                マイページ（成長の記録）
              </h1>
              <p className="text-xs sm:text-sm text-ink-600 mt-1">
                学習の進捗はこのブラウザ内に自動保存されます。ログイン不要でいつでも続きから再開できます。
              </p>
            </div>
            <div className="bg-brand-50 border border-brand-200 rounded-xl px-4 py-2.5 text-center">
              <span className="text-[11px] font-bold text-brand-600 block">
                トータル達成率
              </span>
              <span className="text-2xl font-extrabold text-brand-900">
                {overallPercent}%
              </span>
              <span className="text-[11px] text-ink-500 block">
                {completedTotal} / {totalItems} 教材完了
              </span>
            </div>
          </div>

          {/* 4つの基礎スキル別 進捗バー（成長の視覚化） */}
          <div className="border-t border-cream-200 pt-4 space-y-3">
            <h2 className="text-xs sm:text-sm font-extrabold text-brand-800 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-brand-600" />
              4つの基礎スキル別 進捗状況
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {skillSummaries.map((skill) => (
                <Link
                  key={skill.categoryId}
                  to={`/category/${skill.categoryId}`}
                  className="bg-cream-50 hover:bg-brand-50/70 border border-cream-200 rounded-lg p-3.5 space-y-2 transition-colors block"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-ink-800">{skill.name}</span>
                    <span className="font-extrabold text-brand-700">
                      {skill.percent}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-cream-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        skill.percent >= 100 ? "bg-leaf-600" : "bg-brand-600"
                      }`}
                      style={{ width: `${skill.percent}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-ink-500">
                    完了：{skill.completedItems} / {skill.totalItems} 教材
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 受講中の連続講座 */}
        <section className="bg-white border border-cream-300 rounded-xl p-6 space-y-4">
          <h2 className="text-base font-extrabold text-brand-900 border-b border-cream-200 pb-2.5 flex items-center gap-2">
            <Layers className="w-4 h-4 text-brand-700" />
            連続講座の進行状況
          </h2>

          {COURSES.map((course) => {
            const lessons = getLessonsByCourseId(course.id);
            const summary = getCourseProgressSummary(course.id, lessons);
            return (
              <div
                key={course.id}
                className="border border-cream-300 bg-cream-50/50 rounded-xl p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-bold bg-brand-100 text-brand-800 px-2 py-0.5 rounded">
                      連続講座
                    </span>
                    <h3 className="text-sm sm:text-base font-extrabold text-brand-900 mt-1">
                      {course.title}
                    </h3>
                  </div>
                  {summary.nextLesson && (
                    <Link
                      to={`/courses/${course.id}/lessons/${summary.nextLesson.id}`}
                      className="bg-brand-700 hover:bg-brand-600 text-white text-xs font-bold px-3.5 py-2 rounded-lg inline-flex items-center gap-1 transition-colors"
                    >
                      {summary.completedCount > 0 || summary.inProgressCount > 0
                        ? `続きから再開（${summary.nextLesson.label}）`
                        : "基礎教材から始める"}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-ink-600 font-medium">
                    <span>
                      {summary.completedCount} / {summary.totalCount} 講完了
                    </span>
                    <span className="font-bold text-brand-700">
                      {summary.percent}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-cream-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        summary.percent >= 100 ? "bg-leaf-600" : "bg-brand-600"
                      }`}
                      style={{ width: `${summary.percent}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* 学習中の教材・履歴 */}
        <section className="bg-white border border-cream-300 rounded-xl p-6 space-y-4">
          <h2 className="text-base font-extrabold text-brand-900 border-b border-cream-200 pb-2.5 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-brand-700" />
            進行中・学習済みの教材
          </h2>

          {activeLessons.length === 0 && activeArticles.length === 0 ? (
            <div className="text-center py-6 space-y-3 bg-cream-50 rounded-lg border border-dashed border-cream-300">
              <p className="text-sm text-ink-600 font-medium">
                まだ学習履歴がありません。気になる講座や記事から始めてみましょう！
              </p>
              <Link
                to="/courses/presentation-basics/lessons/canva-basics"
                className="inline-flex items-center gap-1.5 bg-brand-700 hover:bg-brand-600 text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors"
              >
                基礎教材「Canvaの基本機能」を開く
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {activeLessons.map(({ lesson, entry }) => {
                const percent = entry?.progress ?? 0;
                return (
                  <div
                    key={lesson.id}
                    className="border border-cream-300 rounded-lg p-4 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="bg-brand-700 text-white font-bold px-2 py-0.5 rounded">
                          {lesson.label}
                        </span>
                        <span className="bg-cream-200 text-ink-700 px-2 py-0.5 rounded">
                          {getCategoryName(lesson.category)}
                        </span>
                        <span
                          className={`font-bold ${
                            percent >= 100 ? "text-leaf-700" : "text-brand-700"
                          }`}
                        >
                          {percent >= 100 ? "✓ 完了" : `進行度 ${percent}%`}
                        </span>
                      </div>
                      <Link
                        to={`/courses/${lesson.courseId}/lessons/${lesson.id}`}
                        className="text-xs font-bold bg-brand-700 hover:bg-brand-600 text-white px-3 py-1.5 rounded-md transition-colors"
                      >
                        {percent >= 100 ? "復習する →" : "続きから再開 →"}
                      </Link>
                    </div>
                    <h3 className="text-sm font-bold text-ink-900">
                      {lesson.title}
                    </h3>
                    <div className="w-full bg-cream-200 rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full ${
                          percent >= 100 ? "bg-leaf-600" : "bg-brand-600"
                        }`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}

              {activeArticles.map(({ article, entry }) => {
                const percent = entry?.progress ?? 0;
                return (
                  <div
                    key={article.id}
                    className="border border-cream-300 rounded-lg p-4 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="bg-brand-100 text-brand-800 font-bold px-2 py-0.5 rounded inline-flex items-center gap-1">
                          <FileText className="w-3 h-3" />
                          単体記事
                        </span>
                        <span
                          className={`font-bold ${
                            percent >= 100 ? "text-leaf-700" : "text-brand-700"
                          }`}
                        >
                          {percent >= 100 ? "✓ 読了" : `進行度 ${percent}%`}
                        </span>
                      </div>
                      <Link
                        to={`/articles/${article.id}`}
                        className="text-xs font-bold bg-brand-700 hover:bg-brand-600 text-white px-3 py-1.5 rounded-md transition-colors"
                      >
                        {percent >= 100 ? "読み返す →" : "続きから読む →"}
                      </Link>
                    </div>
                    <h3 className="text-sm font-bold text-ink-900">
                      {article.title}
                    </h3>
                    <div className="w-full bg-cream-200 rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full ${
                          percent >= 100 ? "bg-leaf-600" : "bg-brand-600"
                        }`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* さがす機能 */}
        <section className="bg-white border border-cream-300 rounded-xl p-6 space-y-4">
          <h2 className="text-base font-extrabold text-brand-900 border-b border-cream-200 pb-2.5 flex items-center gap-2">
            <Search className="w-4 h-4 text-brand-700" />
            教材をさがす
          </h2>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="キーワードで検索（例：Canva、配色、目次）"
              className="flex-1 border border-cream-300 rounded-lg px-3.5 py-2 text-sm bg-cream-50 focus:bg-white focus:outline-none focus:border-brand-500"
            />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="border border-cream-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-brand-500"
            >
              <option value="all">すべてのカテゴリ</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="divide-y divide-cream-200">
            {searchableItems.length === 0 ? (
              <p className="text-sm text-ink-500 py-6 text-center">
                条件に一致する教材が見つかりませんでした。
              </p>
            ) : (
              searchableItems.slice(0, 8).map((item) => (
                <div
                  key={item.id}
                  className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] mb-1">
                      <span
                        className={`font-bold px-2 py-0.5 rounded ${
                          item.isCourse
                            ? "bg-brand-700 text-white"
                            : "bg-brand-100 text-brand-800"
                        }`}
                      >
                        {item.kind}
                      </span>
                      <span className="bg-cream-200 text-ink-700 px-2 py-0.5 rounded">
                        {getCategoryName(item.category)}
                      </span>
                      {item.progress > 0 && (
                        <span
                          className={`font-bold inline-flex items-center gap-0.5 ${
                            item.progress >= 100
                              ? "text-leaf-700"
                              : "text-brand-700"
                          }`}
                        >
                          {item.progress >= 100 ? (
                            <>
                              <CheckCircle2 className="w-3 h-3" />
                              完了
                            </>
                          ) : (
                            `進行度 ${item.progress}%`
                          )}
                        </span>
                      )}
                    </div>
                    <Link
                      to={item.to}
                      className="text-sm font-bold text-ink-900 hover:text-brand-600 transition-colors block truncate"
                    >
                      {item.title}
                    </Link>
                  </div>
                  <Link
                    to={item.to}
                    className="text-xs font-bold text-brand-700 hover:underline shrink-0"
                  >
                    学習する →
                  </Link>
                </div>
              ))
            )}
          </div>
        </section>

        {/* おすすめ授業 */}
        <section className="bg-white border border-cream-300 rounded-xl p-6 space-y-4">
          <h2 className="text-base font-extrabold text-brand-900 border-b border-cream-200 pb-2.5 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-brand-700" />
            おすすめの授業
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {recommendedLessons.map((lesson) => (
              <Link
                key={lesson.id}
                to={`/courses/${lesson.courseId}/lessons/${lesson.id}`}
                className="border border-cream-300 hover:border-brand-500 rounded-lg p-4 bg-cream-50/40 hover:bg-white transition-all block"
              >
                <div className="flex items-center gap-1.5 text-[11px] mb-1.5">
                  <span className="bg-brand-700 text-white font-bold px-2 py-0.5 rounded">
                    {lesson.label}
                  </span>
                  <span className="bg-brand-100 text-brand-800 font-medium px-2 py-0.5 rounded">
                    {getCategoryName(lesson.category)}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-ink-900 mb-1">
                  {lesson.title}
                </h3>
                <p className="text-xs text-ink-500 line-clamp-2">
                  {lesson.summary}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
};
