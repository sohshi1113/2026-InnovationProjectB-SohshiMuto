import type { CategoryId, CommunityPost, Lesson } from "../types/content";
import { ARTICLES, LESSONS } from "./contentLoader";
import { CATEGORIES } from "../content/courses";

export interface ContentProgressEntry {
  progress: number; // 0 - 100
  completedSections: number[];
  updatedAt: string;
}

export interface LearningStore {
  lessons: Record<string, ContentProgressEntry>;
  articles: Record<string, ContentProgressEntry>;
  communityPosts: CommunityPost[];
  likedPostIds: string[];
}

const STORAGE_KEY = "jitsugaku_learning_store_v1";
const COOKIE_SUMMARY_KEY = "jitsugaku_progress_summary";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 180;

const INITIAL_COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: "sample-q-1",
    type: "question",
    category: "design",
    title: "背景をベージュ系にしたとき、文字色は真っ黒と濃茶どちらが見やすいですか？",
    body: "第二講を読んで背景を薄いクリーム色にしてみたのですが、文字色を真っ黒（#000000）にすると少しキツく感じます。みなさんはどんな文字色を使っていますか？",
    author: "高2・プレゼン勉強中",
    relatedLessonTitle: "第二講：スライドの配色について",
    createdAt: "2026-11-30",
    likes: 5,
    replies: [
      {
        id: "reply-1-1",
        author: "武藤（運営）",
        role: "運営",
        body: "良いところに気づきましたね。クリームやベージュの背景には、真っ黒よりも少し柔らかい濃いグレー（#2E2620）や濃茶（#411E08）を合わせると、読みやすさを保ったまま全体にまとまりが出ます。",
        createdAt: "2026-11-30",
      },
    ],
  },
  {
    id: "sample-s-1",
    type: "showcase",
    category: "presentation",
    title: "最終講の「好きを分解！」で5分間のスライドを作ってみました",
    body: "自分の好きなカフェ巡りと写真撮影の共通点を整理して、カジュアル寄りの暖色ベースで作ってみました。文字量を減らして写真を大きく使うようにしています。改善点があればぜひ教えていただきたいです。",
    author: "大1・Aoi",
    canvaUrl: "https://www.canva.com/",
    relatedLessonTitle: "最終講：プレゼンテーションをつくろう！",
    createdAt: "2026-11-29",
    likes: 8,
    replies: [
      {
        id: "reply-2-1",
        author: "高3・Kento",
        role: "学習者",
        body: "暖色と写真の組み合わせがテーマに合っていて見やすいと思いました。途中に区切りスライドを1枚入れると、話の切り替えがさらに分かりやすくなりそうです。",
        createdAt: "2026-11-29",
      },
    ],
  },
  {
    id: "sample-q-2",
    type: "question",
    category: "research-logic",
    title: "探究発表の参考文献は、Webサイトだけでも問題ないでしょうか？",
    body: "廃校リノベーションのテーマで調べているのですが、自治体の公式サイトやニュース記事を引用するときの書き方で気をつける点を知りたいです。",
    author: "高1・りく",
    relatedLessonTitle: "第三講：スライドの構成について",
    createdAt: "2026-11-27",
    likes: 4,
    replies: [
      {
        id: "reply-3-1",
        author: "武藤（運営）",
        role: "運営",
        body: "自治体の公式サイトや省庁の統計（site:go.jp で見つかる資料など）は信頼度の高い一次情報なので問題ありません。サイト名・記事タイトル・公開日・URLを揃えて最後のスライドに載せておくと、発表全体の信用度が高まります。",
        createdAt: "2026-11-28",
      },
    ],
  },
  {
    id: "sample-s-2",
    type: "showcase",
    category: "canva",
    title: "第六講の模写練習に取り組んでみました",
    body: "Canvaのガイド線とグループ化を使うことで、初めてでもパーツの端を揃えられました。「はみ出す勇気」で図形を少し端から出してみると画面に動きが出て、作っていて面白かったです。",
    author: "中3・Haru",
    relatedLessonTitle: "第六講：所論をつくろう！",
    createdAt: "2026-11-26",
    likes: 6,
    replies: [],
  },
];

const getDefaultStore = (): LearningStore => ({
  lessons: {},
  articles: {},
  communityPosts: INITIAL_COMMUNITY_POSTS,
  likedPostIds: [],
});

const syncSummaryCookie = (store: LearningStore) => {
  try {
    const completedLessons = Object.values(store.lessons).filter(
      (e) => e.progress >= 100
    ).length;
    const completedArticles = Object.values(store.articles).filter(
      (e) => e.progress >= 100
    ).length;
    const payload = encodeURIComponent(
      JSON.stringify({ l: completedLessons, a: completedArticles })
    );
    document.cookie = `${COOKIE_SUMMARY_KEY}=${payload}; path=/; max-age=${COOKIE_MAX_AGE}; SameSite=Lax`;
  } catch {
    // Cookie 書き込み不可環境では無視
  }
};

export const loadLearningStore = (): LearningStore => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultStore();
    const parsed = JSON.parse(raw) as Partial<LearningStore>;
    return {
      lessons: parsed.lessons ?? {},
      articles: parsed.articles ?? {},
      communityPosts:
        Array.isArray(parsed.communityPosts) && parsed.communityPosts.length > 0
          ? parsed.communityPosts
          : INITIAL_COMMUNITY_POSTS,
      likedPostIds: Array.isArray(parsed.likedPostIds)
        ? parsed.likedPostIds
        : [],
    };
  } catch {
    return getDefaultStore();
  }
};

export const saveLearningStore = (store: LearningStore): void => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    syncSummaryCookie(store);
  } catch {
    // ストレージ容量超過などの例外を安全に吸収
  }
};

const makeLessonKey = (courseId: string, lessonId: string) =>
  `${courseId}/${lessonId}`;

export const getLessonProgressEntry = (
  courseId: string,
  lessonId: string
): ContentProgressEntry => {
  const store = loadLearningStore();
  return (
    store.lessons[makeLessonKey(courseId, lessonId)] ?? {
      progress: 0,
      completedSections: [],
      updatedAt: "",
    }
  );
};

export const toggleLessonSection = (
  courseId: string,
  lessonId: string,
  sectionIndex: number,
  totalSections: number
): ContentProgressEntry => {
  const store = loadLearningStore();
  const key = makeLessonKey(courseId, lessonId);
  const current = store.lessons[key] ?? {
    progress: 0,
    completedSections: [],
    updatedAt: "",
  };

  const exists = current.completedSections.includes(sectionIndex);
  const nextSections = exists
    ? current.completedSections.filter((i) => i !== sectionIndex)
    : [...current.completedSections, sectionIndex].sort((a, b) => a - b);

  const progress =
    totalSections > 0
      ? Math.round((nextSections.length / totalSections) * 100)
      : 100;

  const nextEntry: ContentProgressEntry = {
    progress,
    completedSections: nextSections,
    updatedAt: new Date().toISOString(),
  };

  store.lessons[key] = nextEntry;
  saveLearningStore(store);
  return nextEntry;
};

export const markLessonComplete = (
  courseId: string,
  lessonId: string,
  totalSections: number
): ContentProgressEntry => {
  const store = loadLearningStore();
  const key = makeLessonKey(courseId, lessonId);
  const allSections = Array.from({ length: totalSections }, (_, i) => i);
  const nextEntry: ContentProgressEntry = {
    progress: 100,
    completedSections: allSections,
    updatedAt: new Date().toISOString(),
  };
  store.lessons[key] = nextEntry;
  saveLearningStore(store);
  return nextEntry;
};

export const getArticleProgressEntry = (
  articleId: string
): ContentProgressEntry => {
  const store = loadLearningStore();
  return (
    store.articles[articleId] ?? {
      progress: 0,
      completedSections: [],
      updatedAt: "",
    }
  );
};

export const toggleArticleSection = (
  articleId: string,
  sectionIndex: number,
  totalSections: number
): ContentProgressEntry => {
  const store = loadLearningStore();
  const current = store.articles[articleId] ?? {
    progress: 0,
    completedSections: [],
    updatedAt: "",
  };

  const exists = current.completedSections.includes(sectionIndex);
  const nextSections = exists
    ? current.completedSections.filter((i) => i !== sectionIndex)
    : [...current.completedSections, sectionIndex].sort((a, b) => a - b);

  const progress =
    totalSections > 0
      ? Math.round((nextSections.length / totalSections) * 100)
      : 100;

  const nextEntry: ContentProgressEntry = {
    progress,
    completedSections: nextSections,
    updatedAt: new Date().toISOString(),
  };

  store.articles[articleId] = nextEntry;
  saveLearningStore(store);
  return nextEntry;
};

export const markArticleComplete = (
  articleId: string,
  totalSections: number
): ContentProgressEntry => {
  const store = loadLearningStore();
  const allSections = Array.from({ length: totalSections }, (_, i) => i);
  const nextEntry: ContentProgressEntry = {
    progress: 100,
    completedSections: allSections,
    updatedAt: new Date().toISOString(),
  };
  store.articles[articleId] = nextEntry;
  saveLearningStore(store);
  return nextEntry;
};

export interface CourseProgressSummary {
  completedCount: number;
  inProgressCount: number;
  totalCount: number;
  percent: number;
  nextLesson: Lesson | undefined;
}

export const getCourseProgressSummary = (
  courseId: string,
  courseLessons: Lesson[]
): CourseProgressSummary => {
  const store = loadLearningStore();
  const totalCount = courseLessons.length;
  if (totalCount === 0) {
    return {
      completedCount: 0,
      inProgressCount: 0,
      totalCount: 0,
      percent: 0,
      nextLesson: undefined,
    };
  }

  let completedCount = 0;
  let inProgressCount = 0;
  let totalPercentSum = 0;

  for (const lesson of courseLessons) {
    const entry = store.lessons[makeLessonKey(courseId, lesson.id)];
    const p = entry?.progress ?? 0;
    totalPercentSum += p;
    if (p >= 100) completedCount += 1;
    else if (p > 0) inProgressCount += 1;
  }

  // 進行中（0 < p < 100）の最新更新講があればそれを優先、なければ最初の未完了講
  const inProgressLessons = courseLessons
    .map((lesson) => ({
      lesson,
      entry: store.lessons[makeLessonKey(courseId, lesson.id)],
    }))
    .filter(({ entry }) => entry && entry.progress > 0 && entry.progress < 100)
    .sort((a, b) =>
      (b.entry?.updatedAt ?? "").localeCompare(a.entry?.updatedAt ?? "")
    );

  const nextLesson =
    inProgressLessons[0]?.lesson ??
    courseLessons.find(
      (l) => (store.lessons[makeLessonKey(courseId, l.id)]?.progress ?? 0) < 100
    ) ??
    courseLessons[0];

  return {
    completedCount,
    inProgressCount,
    totalCount,
    percent: Math.round(totalPercentSum / totalCount),
    nextLesson,
  };
};

export interface SkillProgressSummary {
  categoryId: CategoryId;
  name: string;
  shortName: string;
  percent: number;
  completedItems: number;
  totalItems: number;
}

export const getSkillProgressSummaries = (): SkillProgressSummary[] => {
  const store = loadLearningStore();
  return CATEGORIES.map((cat) => {
    const catLessons = LESSONS.filter((l) => l.category === cat.id);
    const catArticles = ARTICLES.filter((a) => a.category === cat.id);
    const totalItems = catLessons.length + catArticles.length;
    if (totalItems === 0) {
      return {
        categoryId: cat.id,
        name: cat.name,
        shortName: cat.shortName,
        percent: 0,
        completedItems: 0,
        totalItems: 0,
      };
    }

    let sum = 0;
    let completed = 0;

    for (const l of catLessons) {
      const p = store.lessons[makeLessonKey(l.courseId, l.id)]?.progress ?? 0;
      sum += p;
      if (p >= 100) completed += 1;
    }
    for (const a of catArticles) {
      const p = store.articles[a.id]?.progress ?? 0;
      sum += p;
      if (p >= 100) completed += 1;
    }

    return {
      categoryId: cat.id,
      name: cat.name,
      shortName: cat.shortName,
      percent: Math.round(sum / totalItems),
      completedItems: completed,
      totalItems,
    };
  });
};

export const addCommunityPost = (
  post: Omit<CommunityPost, "id" | "createdAt" | "replies" | "likes">
): CommunityPost[] => {
  const store = loadLearningStore();
  const today = new Date().toISOString().slice(0, 10);
  const newPost: CommunityPost = {
    ...post,
    id: `local-${Date.now()}`,
    createdAt: today,
    replies: [],
    likes: 0,
  };
  store.communityPosts = [newPost, ...store.communityPosts];
  saveLearningStore(store);
  return store.communityPosts;
};

export const addCommunityReply = (
  postId: string,
  author: string,
  body: string
): CommunityPost[] => {
  const store = loadLearningStore();
  const today = new Date().toISOString().slice(0, 10);
  store.communityPosts = store.communityPosts.map((post) => {
    if (post.id !== postId) return post;
    return {
      ...post,
      replies: [
        ...post.replies,
        {
          id: `reply-${Date.now()}`,
          author: author.trim() || "学習者",
          role: "学習者",
          body: body.trim(),
          createdAt: today,
        },
      ],
    };
  });
  saveLearningStore(store);
  return store.communityPosts;
};

export const toggleLikeCommunityPost = (
  postId: string
): { posts: CommunityPost[]; likedIds: string[] } => {
  const store = loadLearningStore();
  const alreadyLiked = store.likedPostIds.includes(postId);
  store.likedPostIds = alreadyLiked
    ? store.likedPostIds.filter((id) => id !== postId)
    : [...store.likedPostIds, postId];

  store.communityPosts = store.communityPosts.map((post) => {
    if (post.id !== postId) return post;
    return {
      ...post,
      likes: Math.max(0, post.likes + (alreadyLiked ? -1 : 1)),
    };
  });

  saveLearningStore(store);
  return { posts: store.communityPosts, likedIds: store.likedPostIds };
};
