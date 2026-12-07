import type { Config } from "tailwindcss";

// 配色はアプリのアイコン(黒の地・テニスボールの黄緑・赤いボール)から取っている(2026-12-07)。
// - slate は Tailwind 既定の青みの灰色を、黄緑に寄せた中立の灰色に置き換える(全画面の地・罫・文字が一度に変わる)
// - brand は明るい地で文字に使える濃い黄緑(白の上で 6.05)
// - ink / ball はアイコンの黒と黄緑。黄緑は明るい地では文字に使わず、黒の上だけで使う
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  darkMode: "class", // ダークテーマは <html class="dark"> でのみ有効（OS設定には追従しない）

  theme: {
    extend: {
      colors: {
        // プラットフォーム別アクセント
        youtube: "#e62117", // YouTube レッド
        twitch: "#9146ff", // Twitch パープル
        brand: "#536B00", // 濃い黄緑（明るい地の色文字・バー）
        ink: "#000000", // アイコンの黒（ヘッダーの帯・選択中のボタン）
        ball: "#C7E21B", // アイコンの黄緑（黒の上だけで使う）
        slate: {
          50: "#F3F4EF", // 地
          100: "#E9EBE3",
          200: "#DCDFD3", // 罫
          300: "#C4C8B9",
          400: "#80866F", // 注記(白の上で 3.78)
          500: "#636956", // 補足(白の上で 5.7)
          600: "#4C5143",
          700: "#383C31",
          800: "#25281F",
          900: "#151711", // 文字
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        num: ["var(--font-num)", "var(--font-body)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
