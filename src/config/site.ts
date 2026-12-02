/**
 * サイト共通設定（外部URLなどはここを1箇所書き換えるだけで全ページに反映されます）
 */
export const SITE_CONFIG = {
  name: "実学系チャンネル",
  subtitle: "プレゼン講座・学びのコミュニティ",
  author: "武藤 壮志",
  description:
    "中高生・大学生に向けて、デザイン力・プレゼン力・リサーチ力・論理的思考力を無料のツールで自分のペースで学ぶ非営利の学習サイトです。",
  links: {
    // 仮URL：運用開始時に実際の招待リンクへ差し替えてください
    discordInviteUrl: "https://discord.gg/example-jitsugaku-channel",
    // 仮URL：運用開始時に実際のGoogleフォームURLへ差し替えてください
    googleFormUrl: "https://docs.google.com/forms/d/e/example-contact-form/viewform",
    canvaUrl: "https://www.canva.com/ja_jp/",
  },
} as const;
