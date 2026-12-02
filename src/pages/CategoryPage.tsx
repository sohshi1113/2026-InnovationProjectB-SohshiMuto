import { useParams, Link } from "react-router-dom";
import { FolderOpen, Layers, FileText, Clock, CheckCircle2 } from "../components/Icons";
import { Layout } from "../components/Layout";
import { ArticleCard } from "../components/ArticleCard";
import { getCategoryById } from "../content/courses";
import { ARTICLES, LESSONS, resolveAssetUrl } from "../utils/contentLoader";
import { loadLearningStore } from "../utils/storage";

export const CategoryPage = () => {
  const { id } = useParams<{ id: string }>();
  const category = id ? getCategoryById(id) : undefined;
  const store = loadLearningStore();

  if (!category) {
    return (
      <Layout>
        <div className="bg-white border border-cream-300 rounded-xl p-8 text-center space-y-4">
          <h1 className="text-lg font-bold text-brand-900">
            カテゴリが見つかりませんでした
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

  const categoryLessons = LESSONS.filter((l) => l.category === category.id);
  const categoryArticles = ARTICLES.filter((a) => a.category === category.id);

  return (
    <Layout>
      <div className="space-y-7">
        <section className="bg-white border border-cream-300 rounded-xl p-6 shadow-[0_1px_3px_rgba(65,30,8,0.05)]">
          <nav className="flex items-center gap-1.5 text-xs text-ink-500 mb-3">
            <Link to="/" className="hover:text-brand-700">
              ホーム
            </Link>
            <span>/</span>
            <span className="text-brand-800 font-bold">{category.name}</span>
          </nav>

          <h1 className="text-xl sm:text-2xl font-extrabold text-brand-900 flex items-center gap-2">
            <FolderOpen className="w-6 h-6 text-brand-700" />
            {category.name}
          </h1>
          <p className="text-xs sm:text-sm text-ink-600 mt-1.5">
            {category.description}
          </p>
        </section>

        {/* 該当する連続講座パート */}
        {categoryLessons.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-base font-extrabold text-brand-900 border-b-2 border-brand-700 pb-2 flex items-center gap-2">
              <Layers className="w-5 h-5 text-brand-700" />
              関連する講座パート（{categoryLessons.length}講）
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {categoryLessons.map((lesson) => {
                const progress =
                  store.lessons[`${lesson.courseId}/${lesson.id}`]?.progress ??
                  0;
                const thumb = resolveAssetUrl(lesson.thumbnail);
                return (
                  <Link
                    key={lesson.id}
                    to={`/courses/${lesson.courseId}/lessons/${lesson.id}`}
                    className="group bg-white border border-cream-300 hover:border-brand-500 rounded-lg overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
                  >
                    <div className="relative aspect-video bg-brand-800 overflow-hidden">
                      {thumb && (
                        <img
                          src={thumb}
                          alt={lesson.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      )}
                      <span className="absolute top-2 left-2 bg-brand-800 text-white text-[11px] font-bold px-2 py-0.5 rounded">
                        {lesson.label}
                      </span>
                      {progress > 0 && (
                        <span
                          className={`absolute bottom-2 right-2 text-[11px] font-bold px-2 py-0.5 rounded inline-flex items-center gap-1 ${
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
                    <div className="p-4 space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] text-ink-400">
                        <span>難易度：{lesson.level}</span>
                        <span className="inline-flex items-center gap-0.5">
                          <Clock className="w-3 h-3" />
                          {lesson.readTime}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-ink-900 group-hover:text-brand-600">
                        {lesson.title}
                      </h3>
                      <p className="text-xs text-ink-500 line-clamp-2">
                        {lesson.summary}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* 該当する単体記事 */}
        {categoryArticles.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-base font-extrabold text-brand-900 border-b-2 border-brand-700 pb-2 flex items-center gap-2">
              <FileText className="w-5 h-5 text-brand-700" />
              単体記事（{categoryArticles.length}件）
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {categoryArticles.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  progress={store.articles[article.id]?.progress ?? 0}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </Layout>
  );
};
