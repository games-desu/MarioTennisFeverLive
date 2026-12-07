import type { Metadata, Viewport } from "next";
import "./globals.css";
import ServiceWorkerRegistrar from "./ServiceWorkerRegistrar";
import AnalyticsTracker from "./AnalyticsTracker";
import { LocaleProvider } from "./components/LocaleProvider";
import SiteHeader from "./components/SiteHeader";
import { M_PLUS_1, Saira_Condensed } from "next/font/google";

// 書体(2026-12-07): 和文は M PLUS 1、数字とロゴの英字は Saira Condensed(得点板のような細長い字形)。
// どちらも Google Fonts を next/font で自前配信する。和文は字数が多いので先読みしない。
const jp = M_PLUS_1({
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
  preload: false,
  variable: "--font-jp",
});
const num = Saira_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
  variable: "--font-num",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mario-tennis-fever-live.vercel.app"),
  title: "FEVER LIVE — マリオテニスフィーバー 配信中まとめ",
  description:
    "【非公式ファンサイト】今この瞬間にマリオテニスフィーバー / Mario Tennis Fever を配信しているYouTube・Twitchチャンネルを横断表示。視聴者数の推移も。",
  applicationName: "FEVER LIVE",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "FEVER LIVE",
  },
  openGraph: {
    title: "FEVER LIVE — マリオテニスフィーバー 配信中まとめ",
    description:
      "【非公式ファンサイト】YouTube・Twitch横断で、今配信中のマリオテニスフィーバーを一覧表示。",
    type: "website",
    siteName: "FEVER LIVE",
    locale: "ja_JP",
    images: [
      { url: "/og.png", width: 1200, height: 630, alt: "FEVER LIVE — マリオテニスフィーバー 配信中まとめ" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FEVER LIVE — マリオテニスフィーバー 配信中まとめ",
    description:
      "【非公式ファンサイト】YouTube・Twitch横断で、今配信中のマリオテニスフィーバーを一覧表示。",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" suppressHydrationWarning className={`${jp.variable} ${num.variable}`}>
      <body className="font-body antialiased min-h-screen bg-slate-50 text-slate-900">
        {/* ダークテーマ初期化：描画前に html.dark を付けてライト→ダークのチラつきを防ぐ。
            設定は端末ごと（localStorage）。実際の色は globals.css のダークテーマ層を参照。 */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('fl-theme')==='dark'){document.documentElement.classList.add('dark');var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content','#000000')}}catch(e){}`,
          }}
        />
        <LocaleProvider>
          <SiteHeader />
          {children}
        </LocaleProvider>
        <ServiceWorkerRegistrar />
        <AnalyticsTracker />
      </body>
    </html>
  );
}
