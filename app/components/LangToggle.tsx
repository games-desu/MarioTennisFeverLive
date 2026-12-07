"use client";

import { useLang } from "./LocaleProvider";

// JP/EN の2ボタン式言語トグル。共通ヘッダー(黒の帯)の上に置く前提の色。
export default function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div className="inline-flex shrink-0 overflow-hidden rounded-full border border-white/25 text-[11px] font-bold">
      <button
        type="button"
        onClick={() => setLang("ja")}
        aria-pressed={lang === "ja"}
        className={`px-2 py-1 transition-colors ${
          lang === "ja" ? "bg-ball text-ink" : "text-white/70 hover:text-white"
        }`}
      >
        JP
      </button>
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`px-2 py-1 transition-colors ${
          lang === "en" ? "bg-ball text-ink" : "text-white/70 hover:text-white"
        }`}
      >
        EN
      </button>
    </div>
  );
}
