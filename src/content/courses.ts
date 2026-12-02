import type { Category, Course } from "../types/content";

export const CATEGORIES: Category[] = [
  {
    id: "presentation",
    name: "プレゼン・構成",
    shortName: "プレゼン",
    description: "聞き手の立場に立ち、伝わるストーリーや発表構成をつくる力",
  },
  {
    id: "design",
    name: "デザイン・配色",
    shortName: "デザイン",
    description: "視線誘導・配色・レイアウトで直感的に理解させる視覚構成力",
  },
  {
    id: "canva",
    name: "Canva・ツール操作",
    shortName: "Canva",
    description: "無料で使えるCanvaやフリー素材・テンプレートの実践活用術",
  },
  {
    id: "research-logic",
    name: "リサーチ・論理的思考",
    shortName: "リサーチ・論理",
    description: "情報の取捨選択や参考文献をもとに納得感のある主張を立てる力",
  },
];

export const getCategoryById = (id: string): Category | undefined =>
  CATEGORIES.find((cat) => cat.id === id);

export const getCategoryName = (id: string): string =>
  getCategoryById(id)?.name ?? id;

export const COURSES: Course[] = [
  {
    id: "presentation-basics",
    title: "プレゼンテーションをつくろう！",
    subtitle: "基礎から実践まで全10講で学ぶ、伝わるスライド制作講座",
    description:
      "Canvaの基本操作からスライドの3つの基本、配色・構成・タイトル・目次・所論の作り方、フリー素材と手の抜き方、そして5分間プレゼンの総合演習までを順を追って学べる連続講座です。",
    targetAudience: "中高生・大学生（スライド作りが初めての方〜基礎を見直したい方）",
    category: "presentation",
    level: "基礎",
    thumbnail: "thumbnails/lessons/02-slide-basics.jpg",
    estimatedTime: "全10講（目安 約100分＋実践）",
    skills: ["デザイン力", "プレゼン力", "リサーチ力", "論理的思考力"],
    isRecommended: true,
  },
];

export const getCourseById = (id: string): Course | undefined =>
  COURSES.find((c) => c.id === id);
