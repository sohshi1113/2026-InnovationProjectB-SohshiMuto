import { useState, type FormEvent } from "react";
import { ExternalLink, MessageSquare, FileText, CheckCircle2 } from "../components/Icons";
import { Layout } from "../components/Layout";
import { SITE_CONFIG } from "../config/site";

export const PrivacyPolicyPage = () => {
  return (
    <Layout>
      <article className="bg-white border border-cream-300 rounded-xl p-6 sm:p-8 space-y-6 shadow-[0_1px_3px_rgba(65,30,8,0.05)]">
        <h1 className="text-xl font-extrabold text-brand-900 border-b border-cream-200 pb-4">
          プライバシーポリシー
        </h1>

        <div className="space-y-5 text-sm text-ink-700 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base font-bold text-brand-800">
              1. 個人情報の収集について
            </h2>
            <p>
              当サイト「{SITE_CONFIG.name}」は非営利の学習支援プラットフォームとして運営されており、利用者登録やアカウント作成を行わず、氏名・住所・メールアドレス等の個人情報を当サイトのサーバー上で収集・保管いたしません。
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-brand-800">
              2. ブラウザストレージ（localStorage・Cookie）の利用について
            </h2>
            <p>
              当サイトでは、利用者の学習進行状況やコミュニティ体験ボードのメモを保存し、次回アクセス時に続きから学習を再開できるようにするため、ブラウザの
              <code>localStorage</code> および <code>Cookie</code>
              機能を利用しております。これらのデータは利用者の端末ブラウザ内にのみ保存され、外部サーバーへ送信されることはありません。
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-brand-800">
              3. 外部サービス（Discord・Googleフォーム）での情報について
            </h2>
            <p>
              お問い合わせ用GoogleフォームやDiscordコミュニティを通じてご連絡いただいた内容は、ご質問への回答および教材・サイト改善の目的にのみ利用いたします。
            </p>
          </section>
        </div>
      </article>
    </Layout>
  );
};

export const DisclaimerPage = () => {
  return (
    <Layout>
      <article className="bg-white border border-cream-300 rounded-xl p-6 sm:p-8 space-y-6 shadow-[0_1px_3px_rgba(65,30,8,0.05)]">
        <h1 className="text-xl font-extrabold text-brand-900 border-b border-cream-200 pb-4">
          免責事項
        </h1>

        <div className="space-y-5 text-sm text-ink-700 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base font-bold text-brand-800">
              1. 情報の正確性について
            </h2>
            <p>
              当サイトに掲載されている講座教材・解説記事は、可能な限り正確で実践的な情報を提供するよう努めておりますが、外部ツール（Canvaやフリー素材サイト等）の仕様変更・利用規約改定等により最新と異なる場合があります。利用時は各サービスの最新規約をご確認ください。
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-brand-800">
              2. 損害等の責任について
            </h2>
            <p>
              当サイトの情報を利用したことによって生じたトラブルや損害等について、運営者は一切の責任を負いかねますのであらかじめご了承ください。
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-brand-800">
              3. 学習データの消失について
            </h2>
            <p>
              ブラウザのキャッシュ・Cookie・サイトデータの削除、シークレットモードでの利用、または端末の変更などにより学習進行度データが消失した場合でも、データの復旧はいたしかねます。
            </p>
          </section>
        </div>
      </article>
    </Layout>
  );
};

export const ContactPage = () => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("教材への質問");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSubmitted(true);
  };

  return (
    <Layout>
      <div className="space-y-6">
        <section className="bg-white border border-cream-300 rounded-xl p-6 sm:p-8 space-y-5 shadow-[0_1px_3px_rgba(65,30,8,0.05)]">
          <div className="border-b border-cream-200 pb-4">
            <h1 className="text-xl font-extrabold text-brand-900">
              お問い合わせ・ご連絡
            </h1>
            <p className="text-xs sm:text-sm text-ink-600 mt-1">
              教材の内容に関するご質問、取り上げてほしいテーマのリクエスト、不具合のご報告などを受け付けています。
            </p>
          </div>

          {/* 推奨連絡窓口（Googleフォーム & Discord） */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border border-cream-300 bg-cream-50 rounded-xl p-5 flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-700">
                  <FileText className="w-4 h-4" />
                  アカウント不要・個別連絡
                </span>
                <h2 className="text-base font-extrabold text-brand-900">
                  Googleフォームで送る
                </h2>
                <p className="text-xs text-ink-600 leading-relaxed">
                  Discordをお持ちでない方や、個別に運営へメッセージを送りたい場合はこちらから送信できます。
                </p>
              </div>
              <a
                href={SITE_CONFIG.links.googleFormUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-brand-700 hover:bg-brand-600 text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-lg inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                Googleフォームを開く
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="border border-cream-300 bg-cream-50 rounded-xl p-5 flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-700">
                  <MessageSquare className="w-4 h-4" />
                  気軽な質問・スライド相談
                </span>
                <h2 className="text-base font-extrabold text-brand-900">
                  Discordで相談する
                </h2>
                <p className="text-xs text-ink-600 leading-relaxed">
                  スライド制作の相談や、他の学習者との情報交換を行いたい場合は、Discordサーバーから連絡いただくのが一番早くやり取りできます。
                </p>
              </div>
              <a
                href={SITE_CONFIG.links.discordInviteUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-white hover:bg-brand-50 text-brand-800 border border-brand-300 text-xs sm:text-sm font-bold px-4 py-2.5 rounded-lg inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                Discordサーバーへ移動
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* サイト内デモフォーム */}
          <div className="border-t border-cream-200 pt-5 space-y-4">
            <div>
              <h2 className="text-sm font-extrabold text-brand-800">
                簡易メッセージフォーム（デモ確認用）
              </h2>
              <p className="text-xs text-ink-500 mt-0.5">
                ※現在の静的ホスティング構成では送信デモのみ動作します。実際のご連絡は上のGoogleフォームまたはDiscordをご利用ください。
              </p>
            </div>

            {submitted ? (
              <div className="bg-leaf-50 border border-leaf-200 rounded-xl p-5 space-y-3">
                <p className="text-sm font-extrabold text-leaf-700 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  送信を受け付けました（デモ表示）
                </p>
                <p className="text-xs text-ink-700 leading-relaxed">
                  ご入力ありがとうございます。本番運用時は{" "}
                  <code>src/config/site.ts</code>{" "}
                  のGoogleフォームURLおよびDiscord招待リンクを差し替えることでそのまま運用できます。
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setName("");
                    setMessage("");
                    setSubmitted(false);
                  }}
                  className="text-xs font-bold text-brand-700 underline cursor-pointer"
                >
                  入力画面に戻る
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-ink-700 mb-1">
                      お名前（ニックネーム可）
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="例：学習者A"
                      className="w-full border border-cream-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-ink-700 mb-1">
                      お問い合わせ種別
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full border border-cream-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-brand-500"
                    >
                      <option value="教材への質問">教材への質問</option>
                      <option value="記事リクエスト">記事・講座のリクエスト</option>
                      <option value="不具合報告">サイトの不具合報告</option>
                      <option value="その他">その他</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-ink-700 mb-1">
                    お問い合わせ内容 <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="ご質問やご要望をご記入ください"
                    className="w-full border border-cream-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand-500"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-brand-700 hover:bg-brand-600 text-white text-sm font-bold px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
                >
                  送信する（デモ）
                </button>
              </form>
            )}
          </div>
        </section>
      </div>
    </Layout>
  );
};
