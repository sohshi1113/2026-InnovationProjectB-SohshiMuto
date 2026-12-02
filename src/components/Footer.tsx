import { Link } from "react-router-dom";
import { Laptop, ExternalLink } from "./Icons";
import { SITE_CONFIG } from "../config/site";

export const Footer = () => {
  const internalLinks = [
    { to: "/", label: "ホーム" },
    { to: "/courses", label: "教材総覧" },
    { to: "/community", label: "コミュニティ" },
    { to: "/mypage", label: "マイページ" },
    { to: "/privacy", label: "プライバシーポリシー" },
    { to: "/disclaimer", label: "免責事項" },
    { to: "/contact", label: "お問い合わせフォーム" },
  ];

  return (
    <footer className="bg-white border-t border-cream-300 mt-14">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex flex-col items-center text-center space-y-5">
          <Link to="/" className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-brand-700 text-white flex items-center justify-center">
              <Laptop className="w-4 h-4" />
            </span>
            <span className="text-base font-extrabold text-brand-800">
              {SITE_CONFIG.name}
            </span>
          </Link>

          <p className="text-xs text-ink-500 max-w-md leading-relaxed">
            {SITE_CONFIG.description}
          </p>

          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs sm:text-sm text-ink-600 font-medium">
            {internalLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="hover:text-brand-600 hover:underline underline-offset-4 transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={SITE_CONFIG.links.discordInviteUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-brand-700 hover:text-brand-500 font-bold"
              >
                Discordコミュニティ
                <ExternalLink className="w-3 h-3" />
              </a>
            </li>
          </ul>

          <div className="pt-4 border-t border-cream-200 w-full text-center text-xs text-ink-400">
            © 2026 {SITE_CONFIG.name}（企画・運営：{SITE_CONFIG.author}）
          </div>
        </div>
      </div>
    </footer>
  );
};
