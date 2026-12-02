import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Laptop,
  Menu,
  X,
  BookOpen,
  MessageSquare,
  User,
  Home,
} from "./Icons";
import { SITE_CONFIG } from "../config/site";

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { to: "/", label: "ホーム", icon: Home, end: true },
    { to: "/courses", label: "教材", icon: BookOpen, end: false },
    { to: "/community", label: "コミュニティ", icon: MessageSquare, end: false },
  ];

  return (
    <header className="bg-white border-b border-cream-300 sticky top-0 z-50 shadow-[0_1px_4px_rgba(65,30,8,0.05)]">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* ロゴ：モックアップ準拠（丸茶背景のPCアイコン＋濃茶テキスト） */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-2.5 group shrink-0"
        >
          <span className="w-10 h-10 rounded-full bg-brand-700 group-hover:bg-brand-600 text-white flex items-center justify-center shadow-sm transition-colors">
            <Laptop className="w-5 h-5" strokeWidth={2.2} />
          </span>
          <div className="leading-tight">
            <span className="text-lg sm:text-xl font-extrabold tracking-tight text-brand-800 block">
              {SITE_CONFIG.name}
            </span>
            <span className="text-[10px] text-ink-400 font-medium hidden sm:block">
              {SITE_CONFIG.subtitle}
            </span>
          </div>
        </Link>

        {/* PCナビゲーション */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-lg text-sm font-bold flex items-center gap-1.5 transition-colors ${
                  isActive
                    ? "bg-brand-100 text-brand-800"
                    : "text-ink-600 hover:bg-cream-100 hover:text-brand-700"
                }`
              }
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </NavLink>
          ))}

          <Link
            to="/mypage"
            className="ml-2 bg-brand-700 hover:bg-brand-600 text-white text-sm font-bold px-5 py-2.5 rounded-full flex items-center gap-1.5 shadow-sm transition-colors"
          >
            <User className="w-4 h-4" />
            マイページ
          </Link>
        </nav>

        {/* モバイル用ボタン */}
        <div className="flex md:hidden items-center gap-2">
          <Link
            to="/mypage"
            onClick={() => setMobileMenuOpen(false)}
            className="bg-brand-700 hover:bg-brand-600 text-white text-xs font-bold px-3.5 py-2 rounded-full flex items-center gap-1"
          >
            <User className="w-3.5 h-3.5" />
            マイページ
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="メニューを開閉"
            className="p-2 rounded-lg text-brand-800 hover:bg-cream-100"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* モバイルドロワー */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-cream-200 px-4 py-3 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `px-3 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 ${
                  isActive
                    ? "bg-brand-100 text-brand-800"
                    : "text-ink-700 hover:bg-cream-100"
                }`
              }
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
};
