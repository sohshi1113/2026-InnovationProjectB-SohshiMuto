import type { ReactNode } from "react";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { Footer } from "./Footer";

interface LayoutProps {
  children: ReactNode;
  hideSidebar?: boolean;
}

export const Layout = ({ children, hideSidebar = false }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-cream-100 flex flex-col text-ink-800">
      <Header />

      <div className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <main className="flex-1 min-w-0 w-full">{children}</main>
          {!hideSidebar && <Sidebar />}
        </div>
      </div>

      <Footer />
    </div>
  );
};
