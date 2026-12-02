import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { CoursesPage } from "./pages/CoursesPage";
import { CourseDetailPage } from "./pages/CourseDetailPage";
import { LessonDetailPage } from "./pages/LessonDetailPage";
import { ArticleDetailPage } from "./pages/ArticleDetailPage";
import { MyPage } from "./pages/MyPage";
import { CommunityPage } from "./pages/CommunityPage";
import { CategoryPage } from "./pages/CategoryPage";
import {
  PrivacyPolicyPage,
  DisclaimerPage,
  ContactPage,
} from "./pages/StaticPages";

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/courses/:courseId" element={<CourseDetailPage />} />
        <Route
          path="/courses/:courseId/lessons/:lessonId"
          element={<LessonDetailPage />}
        />
        <Route path="/articles/:id" element={<ArticleDetailPage />} />
        <Route path="/category/:id" element={<CategoryPage />} />
        <Route path="/mypage" element={<MyPage />} />
        <Route path="/community" element={<CommunityPage />} />
        <Route path="/privacy" element={<PrivacyPolicyPage />} />
        <Route path="/disclaimer" element={<DisclaimerPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
