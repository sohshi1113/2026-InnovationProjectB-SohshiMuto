import { Link } from "react-router-dom";
import { BookOpen, ArrowRight, CheckCircle2, Layers } from "./Icons";
import type { Course } from "../types/content";
import type { CourseProgressSummary } from "../utils/storage";
import { resolveAssetUrl } from "../utils/contentLoader";

interface CourseCardProps {
  course: Course;
  progress: CourseProgressSummary;
}

export const CourseCard = ({ course, progress }: CourseCardProps) => {
  const thumbUrl = resolveAssetUrl(course.thumbnail);
  const hasStarted = progress.completedCount > 0 || progress.inProgressCount > 0;

  return (
    <div className="bg-white border border-cream-300 rounded-xl overflow-hidden shadow-[0_2px_6px_rgba(65,30,8,0.06)] hover:shadow-md transition-shadow">
      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* サムネイル */}
        <Link
          to={`/courses/${course.id}`}
          className="md:col-span-5 relative aspect-video md:aspect-auto overflow-hidden bg-brand-800 block group"
        >
          {thumbUrl && (
            <img
              src={thumbUrl}
              alt={course.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          )}
          <span className="absolute top-3 left-3 bg-brand-800/90 text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-xs">
            <Layers className="w-3.5 h-3.5" />
            連続講座・全{progress.totalCount}講
          </span>
        </Link>

        {/* 本文・進捗 */}
        <div className="md:col-span-7 p-5 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="bg-brand-100 text-brand-800 font-bold px-2.5 py-0.5 rounded">
                {course.level}〜応用
              </span>
              <span className="text-ink-500 font-medium">
                {course.estimatedTime}
              </span>
            </div>

            <Link to={`/courses/${course.id}`} className="group block">
              <h3 className="text-lg sm:text-xl font-extrabold text-brand-900 group-hover:text-brand-600 transition-colors">
                {course.title}
              </h3>
              <p className="text-xs font-bold text-brand-500 mt-0.5">
                {course.subtitle}
              </p>
            </Link>

            <p className="text-xs sm:text-sm text-ink-600 leading-relaxed line-clamp-3">
              {course.description}
            </p>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {course.skills.map((skill) => (
                <span
                  key={skill}
                  className="text-[11px] bg-cream-100 border border-cream-300 text-brand-800 font-medium px-2 py-0.5 rounded-full"
                >
                  #{skill}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t border-cream-200">
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-bold text-ink-700 flex items-center gap-1">
                  {progress.percent >= 100 ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-leaf-600" />
                      全講修了！
                    </>
                  ) : (
                    <>
                      <BookOpen className="w-3.5 h-3.5 text-brand-600" />
                      学習進捗：{progress.completedCount} / {progress.totalCount} 講完了
                    </>
                  )}
                </span>
                <span className="font-extrabold text-brand-700">
                  {progress.percent}%
                </span>
              </div>
              <div className="w-full h-2 bg-cream-200 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    progress.percent >= 100 ? "bg-leaf-600" : "bg-brand-600"
                  }`}
                  style={{ width: `${progress.percent}%` }}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {progress.nextLesson && (
                <Link
                  to={`/courses/${course.id}/lessons/${progress.nextLesson.id}`}
                  className="bg-brand-700 hover:bg-brand-600 text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-lg inline-flex items-center gap-1.5 transition-colors"
                >
                  {hasStarted
                    ? `続きから学ぶ（${progress.nextLesson.label}）`
                    : "基礎教材から始める"}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
              <Link
                to={`/courses/${course.id}`}
                className="border border-cream-300 hover:border-brand-500 text-brand-800 bg-cream-50 hover:bg-brand-50 text-xs sm:text-sm font-bold px-4 py-2 rounded-lg transition-colors"
              >
                全10講の目次を見る
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
