export type CategoryId =
  | "presentation"
  | "design"
  | "canva"
  | "research-logic";

export type DifficultyLevel = "基礎" | "実践" | "応用";

export interface Category {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
}

export interface ResourceLink {
  label: string;
  url: string;
  type: "canva" | "doc" | "link";
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  targetAudience: string;
  category: CategoryId;
  level: DifficultyLevel;
  thumbnail: string;
  estimatedTime: string;
  skills: string[];
  isRecommended?: boolean;
}

export interface MarkdownSection {
  id: string;
  heading: string;
  content: string;
}

export interface Lesson {
  id: string;
  courseId: string;
  order: number;
  label: string; // 例: "基礎教材", "初講", "小話①"
  lessonType: "main" | "extra";
  title: string;
  category: CategoryId;
  level: DifficultyLevel;
  date: string;
  readTime: string;
  thumbnail?: string;
  summary: string;
  isPopular?: boolean;
  isRecommended?: boolean;
  resources?: ResourceLink[];
  introMarkdown: string;
  sections: MarkdownSection[];
  rawBody: string;
}

export interface Article {
  id: string;
  title: string;
  category: CategoryId;
  level: DifficultyLevel;
  date: string;
  readTime: string;
  thumbnail?: string;
  summary: string;
  isRecommended?: boolean;
  isPopular?: boolean;
  relatedCourseId?: string;
  introMarkdown: string;
  sections: MarkdownSection[];
  rawBody: string;
}

export type CommunityPostType = "question" | "showcase";

export interface CommunityReply {
  id: string;
  author: string;
  role?: "運営" | "学習者";
  body: string;
  createdAt: string;
}

export interface CommunityPost {
  id: string;
  type: CommunityPostType;
  category: CategoryId;
  title: string;
  body: string;
  author: string;
  canvaUrl?: string;
  relatedLessonTitle?: string;
  createdAt: string;
  replies: CommunityReply[];
  likes: number;
}
