import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  MessageSquare,
  ExternalLink,
  HelpCircle,
  Sparkles,
  Send,
  ThumbsUp,
  Reply,
  Link2,
  Info,
} from "../components/Icons";
import { Layout } from "../components/Layout";
import { SITE_CONFIG } from "../config/site";
import { CATEGORIES, getCategoryName } from "../content/courses";
import type {
  CategoryId,
  CommunityPost,
  CommunityPostType,
} from "../types/content";
import {
  addCommunityPost,
  addCommunityReply,
  loadLearningStore,
  toggleLikeCommunityPost,
} from "../utils/storage";

type FilterTab = "all" | CommunityPostType;

export const CommunityPage = () => {
  const initialStore = loadLearningStore();
  const [posts, setPosts] = useState<CommunityPost[]>(
    initialStore.communityPosts
  );
  const [likedIds, setLikedIds] = useState<string[]>(initialStore.likedPostIds);

  const [filterTab, setFilterTab] = useState<FilterTab>("all");
  const [showPostForm, setShowPostForm] = useState(false);

  // 新規投稿フォームstate
  const [postType, setPostType] = useState<CommunityPostType>("question");
  const [category, setCategory] = useState<CategoryId>("presentation");
  const [author, setAuthor] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [canvaUrl, setCanvaUrl] = useState("");

  // 返信フォームstate（投稿IDごとに管理）
  const [replyOpenId, setReplyOpenId] = useState<string | null>(null);
  const [replyAuthor, setReplyAuthor] = useState("");
  const [replyBody, setReplyBody] = useState("");

  const handleCreatePost = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;

    const updated = addCommunityPost({
      type: postType,
      category,
      title: title.trim(),
      body: body.trim(),
      author: author.trim() || "学習者（ゲスト）",
      canvaUrl:
        postType === "showcase" && canvaUrl.trim()
          ? canvaUrl.trim()
          : undefined,
    });
    setPosts(updated);
    setTitle("");
    setBody("");
    setCanvaUrl("");
    setShowPostForm(false);
  };

  const handleCreateReply = (e: FormEvent, postId: string) => {
    e.preventDefault();
    if (!replyBody.trim()) return;
    const updated = addCommunityReply(postId, replyAuthor, replyBody);
    setPosts(updated);
    setReplyBody("");
    setReplyOpenId(null);
  };

  const handleToggleLike = (postId: string) => {
    const result = toggleLikeCommunityPost(postId);
    setPosts(result.posts);
    setLikedIds(result.likedIds);
  };

  const visiblePosts = posts.filter(
    (p) => filterTab === "all" || p.type === filterTab
  );

  return (
    <Layout>
      <div className="space-y-6">
        {/* 上部：Discord参加＆お問い合わせ導線カード */}
        <section className="bg-brand-800 text-white rounded-xl p-6 shadow-md relative overflow-hidden">
          <div className="absolute -right-8 -bottom-8 w-36 h-36 rounded-full bg-white/10 pointer-events-none" />
          <div className="relative z-10 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold bg-white/15 px-3 py-1 rounded-full">
              <MessageSquare className="w-3.5 h-3.5" />
              リアルタイム質問・交流・お問い合わせ
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold">
              実学系チャンネル コミュニティ
            </h1>
            <p className="text-xs sm:text-sm text-cream-200 leading-relaxed max-w-2xl">
              教材を進めていてわからなかった点の質問や、Canvaで作ったスライドの成果発表・フィードバック交換ができる場所です。リアルタイムでの相談や運営への連絡は <strong>Discordサーバー</strong>（またはGoogleフォーム）からお気軽にどうぞ！
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={SITE_CONFIG.links.discordInviteUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-white text-brand-900 hover:bg-cream-100 text-xs sm:text-sm font-extrabold px-4 py-2.5 rounded-lg inline-flex items-center gap-1.5 shadow-xs transition-colors"
              >
                Discordサーバーに参加する
                <ExternalLink className="w-4 h-4" />
              </a>
              <Link
                to="/contact"
                className="bg-brand-700 hover:bg-brand-600 border border-white/25 text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-lg inline-flex items-center gap-1.5 transition-colors"
              >
                お問い合わせ（Googleフォーム）
              </Link>
            </div>
          </div>
        </section>

        {/* ローカル体験モードの説明 */}
        <div className="bg-cream-50 border border-cream-300 rounded-lg px-4 py-3 flex items-start gap-2.5 text-xs text-ink-600">
          <Info className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            下のQ&A・成果物シェアボードは、非営利・サーバーレス運用にあわせて<strong>ブラウザ内ローカル保存で体験できるボード</strong>です。投稿・返信はあなたのブラウザに保存されます。他の学習者や運営とリアルタイムでやり取りしたい場合は上のDiscordをご活用ください。
          </p>
        </div>

        {/* タブ＋新規投稿ボタン */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: `すべて (${posts.length})` },
                {
                  id: "question",
                  label: `質問・相談 (${
                    posts.filter((p) => p.type === "question").length
                  })`,
                },
                {
                  id: "showcase",
                  label: `成果物シェア (${
                    posts.filter((p) => p.type === "showcase").length
                  })`,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterTab(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  filterTab === tab.id
                    ? "bg-brand-700 text-white"
                    : "bg-white border border-cream-300 text-ink-700 hover:bg-brand-50"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowPostForm((prev) => !prev)}
            className="bg-brand-700 hover:bg-brand-600 text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
            {showPostForm ? "フォームを閉じる" : "質問・成果物を投稿する"}
          </button>
        </div>

        {/* 投稿フォーム */}
        {showPostForm && (
          <form
            onSubmit={handleCreatePost}
            className="bg-white border-2 border-brand-200 rounded-xl p-5 sm:p-6 space-y-4 shadow-sm"
          >
            <h2 className="text-base font-extrabold text-brand-900">
              新しいスレッドを作成
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-ink-700 mb-1">
                  投稿タイプ
                </label>
                <select
                  value={postType}
                  onChange={(e) =>
                    setPostType(e.target.value as CommunityPostType)
                  }
                  className="w-full border border-cream-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-brand-500"
                >
                  <option value="question">質問・わからないことの相談</option>
                  <option value="showcase">制作物の成果シェア</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-ink-700 mb-1">
                  カテゴリ
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as CategoryId)}
                  className="w-full border border-cream-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-brand-500"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-ink-700 mb-1">
                  ニックネーム（任意）
                </label>
                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="例：高2・たろう"
                  className="w-full border border-cream-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-ink-700 mb-1">
                タイトル <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={
                  postType === "question"
                    ? "例：タイトルスライドの配色選びで迷っています"
                    : "例：【成果物】最終講の5分プレゼンを作ってみました！"
                }
                className="w-full border border-cream-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand-500"
              />
            </div>

            {postType === "showcase" && (
              <div>
                <label className="block text-xs font-bold text-ink-700 mb-1">
                  Canva 共有リンクなど（任意）
                </label>
                <input
                  type="url"
                  value={canvaUrl}
                  onChange={(e) => setCanvaUrl(e.target.value)}
                  placeholder="https://www.canva.com/design/..."
                  className="w-full border border-cream-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand-500"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-ink-700 mb-1">
                本文 <span className="text-red-600">*</span>
              </label>
              <textarea
                required
                rows={4}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="つまずいた箇所や、工夫したポイント・フィードバックをもらいたい点などを自由に書いてください。"
                className="w-full border border-cream-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand-500"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowPostForm(false)}
                className="px-4 py-2 text-xs sm:text-sm font-bold text-ink-600 hover:bg-cream-100 rounded-lg cursor-pointer"
              >
                キャンセル
              </button>
              <button
                type="submit"
                className="bg-brand-700 hover:bg-brand-600 text-white text-xs sm:text-sm font-bold px-5 py-2 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                投稿する
              </button>
            </div>
          </form>
        )}

        {/* スレッド一覧 */}
        <div className="space-y-4">
          {visiblePosts.map((post) => {
            const isLiked = likedIds.includes(post.id);
            const isReplyOpen = replyOpenId === post.id;

            return (
              <article
                key={post.id}
                className="bg-white border border-cream-300 rounded-xl p-5 sm:p-6 space-y-4 shadow-[0_1px_3px_rgba(65,30,8,0.05)]"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  {post.type === "question" ? (
                    <span className="inline-flex items-center gap-1 bg-brand-700 text-white font-bold px-2.5 py-0.5 rounded-full">
                      <HelpCircle className="w-3.5 h-3.5" />
                      質問・相談
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 bg-leaf-600 text-white font-bold px-2.5 py-0.5 rounded-full">
                      <Sparkles className="w-3.5 h-3.5" />
                      成果物シェア
                    </span>
                  )}

                  <span className="bg-cream-200 text-brand-800 font-bold px-2 py-0.5 rounded">
                    {getCategoryName(post.category)}
                  </span>

                  {post.relatedLessonTitle && (
                    <span className="text-[11px] text-ink-500">
                      関連：{post.relatedLessonTitle}
                    </span>
                  )}

                  <span className="text-ink-400 ml-auto">
                    {post.author}・{post.createdAt}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-base sm:text-lg font-extrabold text-brand-900">
                    {post.title}
                  </h3>
                  <p className="text-sm text-ink-700 leading-relaxed whitespace-pre-line">
                    {post.body}
                  </p>

                  {post.canvaUrl && (
                    <a
                      href={post.canvaUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold bg-brand-50 hover:bg-brand-100 text-brand-800 border border-brand-200 px-3 py-1.5 rounded-lg transition-colors"
                    >
                      <Link2 className="w-3.5 h-3.5" />
                      共有された制作物リンクを見る
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                {/* アクションバー */}
                <div className="flex items-center gap-3 pt-2 border-t border-cream-200 text-xs">
                  <button
                    type="button"
                    onClick={() => handleToggleLike(post.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold border transition-colors cursor-pointer ${
                      isLiked
                        ? "bg-brand-100 border-brand-300 text-brand-800"
                        : "bg-cream-50 border-cream-300 text-ink-600 hover:bg-brand-50"
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    いいね ({post.likes})
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setReplyOpenId(isReplyOpen ? null : post.id)
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold bg-cream-50 border border-cream-300 text-ink-700 hover:bg-brand-50 hover:text-brand-800 transition-colors cursor-pointer"
                  >
                    <Reply className="w-3.5 h-3.5" />
                    回答・コメントする ({post.replies.length})
                  </button>
                </div>

                {/* 回答スレッド */}
                {post.replies.length > 0 && (
                  <div className="space-y-2.5 pl-3 sm:pl-5 border-l-2 border-cream-300">
                    {post.replies.map((reply) => (
                      <div
                        key={reply.id}
                        className="bg-cream-50 border border-cream-200 rounded-lg p-3.5 space-y-1.5"
                      >
                        <div className="flex items-center gap-2 text-xs">
                          <span className="font-bold text-ink-800">
                            {reply.author}
                          </span>
                          {reply.role === "運営" && (
                            <span className="bg-brand-700 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                              運営
                            </span>
                          )}
                          <span className="text-ink-400 ml-auto">
                            {reply.createdAt}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-ink-700 leading-relaxed whitespace-pre-line">
                          {reply.body}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* 返信フォーム */}
                {isReplyOpen && (
                  <form
                    onSubmit={(e) => handleCreateReply(e, post.id)}
                    className="bg-cream-50 border border-cream-300 rounded-lg p-4 space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        value={replyAuthor}
                        onChange={(e) => setReplyAuthor(e.target.value)}
                        placeholder="ニックネーム（任意）"
                        className="sm:w-48 border border-cream-300 rounded-lg px-3 py-1.5 text-xs bg-white focus:outline-none focus:border-brand-500"
                      />
                      <input
                        type="text"
                        required
                        value={replyBody}
                        onChange={(e) => setReplyBody(e.target.value)}
                        placeholder="回答や応援コメントを入力..."
                        className="flex-1 border border-cream-300 rounded-lg px-3 py-1.5 text-xs bg-white focus:outline-none focus:border-brand-500"
                      />
                      <button
                        type="submit"
                        className="bg-brand-700 hover:bg-brand-600 text-white text-xs font-bold px-4 py-1.5 rounded-lg shrink-0 cursor-pointer"
                      >
                        返信する
                      </button>
                    </div>
                  </form>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </Layout>
  );
};
