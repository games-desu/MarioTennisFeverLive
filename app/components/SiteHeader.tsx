"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "./LocaleProvider";
import LangToggle from "./LangToggle";
import ThemeToggle from "./ThemeToggle";
import type { DictKey } from "@/lib/i18n";

// 全ページ共通のヘッダー(2026-12-07)。アイコンと同じ黒の帯に、黄緑の文字。
// いま見ているページは、帯の下辺に黄緑の線(コートのベースライン)を引いて示す。
// 帯は明るい/暗いテーマのどちらでも黒のまま。globals.css のダークテーマ層に上書きされないよう、
// slate や white の色クラスは使わない。
const TABS: { href: string; key: DictKey; match: (p: string) => boolean }[] = [
  { href: "/", key: "tab.live", match: (p) => p === "/" },
  { href: "/history", key: "tab.history", match: (p) => p.startsWith("/history") },
  { href: "/analytics", key: "tab.analytics", match: (p) => p.startsWith("/analytics") },
  { href: "/streamers", key: "tab.streamers", match: (p) => p.startsWith("/streamers") },
];

export default function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const { t } = useLang();
  if (pathname.startsWith("/admin")) return null;

  return (
    <header className="site-header bg-ink text-white">
      <div className="mx-auto flex max-w-3xl items-center lg:max-w-6xl 2xl:max-w-7xl gap-3 px-4 pt-3">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ball"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icon-192.png" alt="" width={36} height={36} className="h-9 w-9" />
          <span className="font-num text-[26px] font-extrabold uppercase leading-none tracking-[0.02em] text-ball">
            Fever Live
          </span>
        </Link>
        <div className="ml-auto flex items-center gap-2">
          <LangToggle />
          <ThemeToggle />
        </div>
      </div>
      <nav
        aria-label={t("tab.label")}
        className="mx-auto flex max-w-3xl gap-5 lg:max-w-6xl 2xl:max-w-7xl overflow-x-auto px-4 pt-2 [scrollbar-width:none]"
      >
        {TABS.map((tab) => {
          const on = tab.match(pathname);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={on ? "page" : undefined}
              className={`shrink-0 whitespace-nowrap border-b-[3px] pb-2 pt-1 text-[13px] font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ball ${
                on ? "border-ball text-white" : "border-transparent text-white/60 hover:text-white"
              }`}
            >
              {t(tab.key)}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
