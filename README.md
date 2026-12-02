# 実学系チャンネル（プレゼン講座・学びのコミュニティ）

中高生・大学生に向けて、**デザイン力・プレゼン力・リサーチ力・論理的思考力**の4つの基礎スキルを、Canvaやドキュメント等の無料ツールで楽しく身につける非営利の学習プラットフォームです。

## 技術構成
- **Frontend**: React 19 + TypeScript + Vite 8 + Tailwind CSS v4 + React Router v7
- **コンテンツ管理**: Markdown（`react-markdown` + `remark-gfm`）＋ Vite `import.meta.glob` による自動読み込み
- **進捗・体験データ保存**: サーバーレス運用（ブラウザ `localStorage` メイン ＋ 軽量 Cookie 同期）
- **ホスティング**: GitHub Pages（GitHub Actions 自動デプロイ、`public/404.html` による SPA リロード対応済み）

## ローカル開発コマンド
```bash
npm install
npm run dev      # 開発サーバー起動
npm run lint     # Lint チェック (oxlint)
npm run build    # 型チェック & 本番ビルド
```

## 今後のコンテンツ追加・運用ガイド

### 1. 単体記事を追加する
`src/content/articles/` フォルダに `.md` ファイルを追加するだけで自動的にサイト（トップページ・教材総覧・カテゴリ検索・マイページ）へ反映されます。

```markdown
---
id: unique-article-slug
title: 記事タイトル
category: presentation # presentation | design | canva | research-logic
level: 基礎            # 基礎 | 実践 | 応用
date: 2026-12-05
readTime: 約5分
summary: カード一覧に表示される要約文
isRecommended: false
isPopular: false
relatedCourseId: presentation-basics
---

導入文をここに書きます。

## 1. 見出し（自動的に目次と進捗チェック対象になります）

本文を Markdown 形式で書けます。
```

### 2. 連続講座の各講を追加・編集する
`src/content/lessons/` 内の `.md` ファイルを編集・追加してください（`order` の数値順に表示されます）。

### 3. Discord・GoogleフォームのURLを差し替える
`src/config/site.ts` の `SITE_CONFIG.links` を書き換えると、全ページのリンクが一括で更新されます。

### 4. 将来独自ドメイン（Cloudflare Pages 等）へ移行するとき
`vite.config.ts` の `base` を `'/'` に変更してビルドするだけで移行できます。
