// UI文言の日英辞書。公開3ページ（トップ・推移・ランキング）が対象で、admin配下は日本語のみ。
// キーは <画面>.<用途>。値の埋め込みが必要な文は各コンポーネント側で lang 分岐する。
// ロケールの保持・切替は app/components/LocaleProvider.tsx（localStorage "fl-lang"＋?lang=クエリ）。

export type Lang = "ja" | "en";

type Entry = { ja: string; en: string };

const DICT = {
  // 共通
  "common.loading": { ja: "読み込み中…", en: "Loading…" },
  "common.fetchError": { ja: "取得に失敗しました", en: "Failed to load" },
  "common.disclaimer": {
    ja: "本サイトは非公式のファン制作サイトです。任天堂株式会社および「マリオテニス」シリーズ各作品の公式、YouTube・Twitch とは一切関係ありません。各名称・商標は各権利者に帰属します。",
    en: "This is an unofficial fan-made site. It is not affiliated with Nintendo Co., Ltd., the Mario Tennis series, YouTube, or Twitch. All names and trademarks belong to their respective owners.",
  },
  "common.disclaimerShort": {
    ja: "本サイトは非公式のファン制作サイトです。任天堂株式会社および各権利者とは一切関係ありません。",
    en: "This is an unofficial fan-made site, not affiliated with Nintendo Co., Ltd. or any rights holders.",
  },
  "common.all": { ja: "すべて", en: "All" },
  "nav.home": { ja: "ライブボードに戻る", en: "Back to Live Board" },
  "nav.analytics": { ja: "ランキング・記録 →", en: "Rankings & Records →" },
  "nav.history": { ja: "推移 →", en: "Trends →" },
  "nav.streamers": { ja: "配信者検索 →", en: "Find streamers →" },
  "nav.about": { ja: "このアプリについて", en: "About this app" },
  // 共通ヘッダーのタブ(app/components/SiteHeader.tsx)
  "tab.label": { ja: "ページ", en: "Pages" },
  "tab.live": { ja: "配信中", en: "Live" },
  "tab.history": { ja: "推移", en: "Trends" },
  "tab.analytics": { ja: "ランキング・記録", en: "Rankings & Records" },
  "tab.streamers": { ja: "配信者", en: "Streamers" },

  // 配信者検索・詳細
  "st.title": { ja: "配信者検索", en: "Streamer Search" },
  "st.subtitle": {
    ja: "これまでに観測した配信者を名前で検索できます。名前を押すと配信傾向などの詳細が見られます。",
    en: "Search the streamers we have tracked. Tap a name to see their streaming patterns and details.",
  },
  "st.placeholder": { ja: "配信者名で検索…", en: "Search by streamer name…" },
  "st.recentHeader": { ja: "最近配信したチャンネル", en: "Recently active channels" },
  "st.resultsHeader": { ja: "検索結果", en: "Results" },
  "st.noResults": { ja: "見つかりませんでした。", en: "No streamers found." },
  "st.lastStreamed": { ja: "最終配信", en: "Last streamed" },
  "st.open": { ja: "チャンネルを開く ↗", en: "Open channel ↗" },
  "st.subs": { ja: "登録者", en: "Subscribers" },
  "st.since": { ja: "チャンネル開設", en: "Channel since" },
  "st.kpiHours": { ja: "配信時間", en: "Stream hours" },
  "st.kpiViewerHours": { ja: "延べ視聴", en: "Viewer-hours" },
  "st.kpiAvg": { ja: "平均同時視聴", en: "Avg viewers" },
  "st.kpiAvgDuration": { ja: "平均配信時間", en: "Avg duration" },
  "st.kpiRankNote": {
    ja: "各カード下段は期間内に配信した全チャンネル中の順位です。平均配信時間は観測の最初〜最後の時刻から推定しています。",
    en: "The bottom line of each card is the rank among all channels active in the period. Average duration is estimated from first–last observation times.",
  },
  "st.hourTitle": { ja: "時間帯の傾向（日本時間）", en: "Hours of day (JST)" },
  "st.dowTitle": { ja: "曜日の傾向", en: "Days of week" },
  "st.recent": { ja: "直近の配信", en: "Recent streams" },
  "st.notFound": {
    ja: "このチャンネルのデータが見つかりませんでした。",
    en: "No data found for this channel.",
  },
  "st.rankTitle": {
    ja: "延べ視聴時間（同時視聴×時間）順の順位。全タイトル・YouTube/Twitch合算、比較は直前の同じ長さの期間。",
    en: "Rank by viewer-hours (concurrent viewers × hours), all games and platforms combined. Change vs the preceding period of the same length.",
  },
  "st.rankNew": { ja: "前期間データなし", en: "no data in prev. period" },
  "st.dataNote": {
    ja: "数値は本サイトが収集したスナップショットに基づく推定値です（収集間隔の粒度）。✓付きの配信時間はアーカイブから取得した実測値です（1日1回更新）。",
    en: "Figures are estimates based on snapshots collected by this site. Durations marked ✓ are actual times from the archive (updated once a day).",
  },
  "st.cardTitle": { ja: "記録カード", en: "Record card" },
  "st.cardLead": {
    ja: "選んでいる期間の記録を1枚の画像にします。Xへの投稿や保存に使えます。",
    en: "Turns the record for the selected period into a single image you can post or save.",
  },
  "st.cardMake": { ja: "カードを作る", en: "Make a card" },
  "st.cardMaking": { ja: "カードを作っています…", en: "Making the card…" },
  "st.cardFailed": {
    ja: "カードを作れませんでした。時間をおいてもう一度お試しください。",
    en: "The card could not be made. Please try again later.",
  },
  "st.cardPostX": { ja: "Xに投稿", en: "Post on X" },
  "st.cardSave": { ja: "画像を保存", en: "Save image" },
  "st.cardCopy": { ja: "リンクをコピー", en: "Copy link" },
  "st.cardCopied": { ja: "コピーしました", en: "Copied" },
  "st.cardNote": {
    ja: "「Xに投稿」では、このページのリンクに直近30日のカードが付いて表示されます。7日・90日のカードを載せたいときは、画像を保存して投稿に添付してください。",
    en: "“Post on X” shares the link to this page, which shows the last-30-day card. To post the 7- or 90-day card, save the image and attach it.",
  },
  "st.actualTitle": {
    ja: "アーカイブから取得した実測の配信時間",
    en: "Actual duration from the archive",
  },

  // トップ（ライブボード）
  "home.title": { ja: "マリオテニス配信中ボード", en: "Mario Tennis Live Board" },
  "home.updated": { ja: "更新", en: "Updated" },
  "home.admin": { ja: "管理ページ", en: "Admin" },
  "home.liveNow": { ja: "いま配信中", en: "Live now" },
  "home.vsLast": { ja: "前回比", en: "vs last" },
  "home.vsLastTitle": {
    ja: "本日1つ前の収集時点（Twitchは約4分前・YouTubeは時間帯により5〜60分前）の総視聴者数との差",
    en: "Change from the previous collection today (Twitch: ~4 min ago; YouTube: 5–60 min ago depending on time of day)",
  },
  "home.watching": { ja: "人が視聴中", en: "watching now" },
  "home.streams": { ja: "配信数", en: "Live streams" },
  "home.todayPeak": { ja: "本日ピーク", en: "Today's peak" },
  "home.counting": { ja: "集計中", en: "Counting…" },
  "home.sort": { ja: "並び替え", en: "Sort" },
  "home.filter": { ja: "絞り込み", en: "Filter" },
  "home.evLive": { ja: "大会 開催中", en: "Tournament live" },
  "home.evSoon": { ja: "このあと大会", en: "Tournament soon" },
  "home.evHost": { ja: "主催", en: "Host:" },
  "home.evPage": { ja: "大会ページ", en: "Event page" },
  "home.evNone": {
    ja: "この大会の配信は、まだ見つかっていません。",
    en: "No streams for this tournament found yet.",
  },
  "home.evNote": {
    ja: "配信はタイトル（「大会」など）と主催者名から自動で選んでいます。",
    en: "Streams are picked automatically from titles and the host name.",
  },
  "sort.viewers": { ja: "視聴者数", en: "Viewers" },
  "sort.name": { ja: "名前順", en: "Name" },
  "sort.elapsed": { ja: "経過時間", en: "Uptime" },
  "home.timingTitle": { ja: "取得と更新のタイミング", en: "Data collection & refresh" },
  "home.ytFetch": { ja: "YouTube 取得", en: "YouTube" },
  "home.twFetch": { ja: "Twitch 取得", en: "Twitch" },
  "home.screenRefresh": { ja: "画面の更新", en: "Page refresh" },
  "home.last": { ja: "最終", en: "Last" },
  "home.every1min": { ja: "1分ごと", en: "Every minute" },
  "home.ytFetchDesc": {
    ja: "配信が集中する夜ほど短い間隔（21:00〜翌1:00 頃は約5分・夕方〜夜は約10〜15分・深夜は約20分・日中は約60分）",
    en: "Fetched more often at night when streams peak (~5 min around 21:00–1:00 JST, ~10–15 min in the evening, ~20 min late at night, ~60 min in the daytime)",
  },
  "home.twFetchDesc": {
    ja: "終日ほぼ一定で約4分ごと",
    en: "Roughly every 4 minutes, all day",
  },
  "home.refreshDesc": {
    ja: "取得済みデータを自動で再読込（閲覧時に外部APIは呼び出しません）",
    en: "Auto-reloads stored data (no external API calls while viewing)",
  },
  // 昨日の見どころ（日付や人数を埋め込む文は YesterdayHighlights 側で lang 分岐）
  "home.hlTitle": { ja: "昨日の見どころ", en: "Yesterday's highlights" },
  "home.hlTop": { ja: "視聴者数トップ3", en: "Most watched" },
  "home.hlPeak": { ja: "最大同時視聴", en: "peak viewers" },
  "home.hlBest": { ja: "自己最高を更新", en: "New personal best" },
  "home.hlNew": { ja: "初登場", en: "First time here" },
  "home.hlLongest": { ja: "最長配信", en: "Longest stream" },
  "home.viewersNote": {
    ja: "視聴者数は取得時点の同時視聴者数です。",
    en: "Viewer counts are concurrent viewers at collection time.",
  },

  // 配信リスト
  "list.empty": {
    ja: "いま配信中のチャンネルはありません。",
    en: "No channels are live right now.",
  },
  "list.viewers": { ja: "視聴者", en: "viewers" },
  "list.justStarted": { ja: "開始直後", en: "Just started" },
  "list.trendUp": { ja: "上昇", en: "Rising" },
  "list.trendDown": { ja: "下降", en: "Falling" },
  "list.trendTitle": {
    ja: "少し前（約20〜60分前・収集間隔による）と比べた同時視聴者数の増減（±3人以上かつ±5%以上で表示）",
    en: "Change in concurrent viewers vs a while ago (~20–60 min, depending on collection interval; shown at ±3+ viewers and ±5%+)",
  },

  // 推移
  "hist.subtitle": {
    ja: "上：総同時視聴者数のうごき／下：どのチャンネルがいつ配信していたか。",
    en: "Top: total concurrent viewers over time. Bottom: who was streaming, and when.",
  },
  "hist.game": { ja: "タイトル", en: "Game" },
  "hist.platform": { ja: "対象", en: "Platform" },
  "hist.range": { ja: "期間", en: "Range" },
  "hist.total": { ja: "総同時視聴者数", en: "Total concurrent viewers" },
  "hist.peak": { ja: "ピーク", en: "Peak" },
  "hist.noData": {
    ja: "この期間のデータはまだありません。",
    en: "No data for this period yet.",
  },
  "hist.timeline": { ja: "配信タイムライン", en: "Stream timeline" },
  "hist.note": {
    ja: "総同時視聴者数は各時点の YouTube＋Twitch の同時視聴合算です（配信のない時間帯は0）。タイムラインの帯は配信していた時間、色はゲームタイトル、濃さはピーク視聴者数を表します。行頭のドットは YouTube / Twitch の別です。",
    en: "Total concurrent viewers = YouTube + Twitch combined at each point (0 when nothing is live). Timeline bars show when each channel was live; the color is the game, and darker bars mean higher peak viewers. The dot before each name shows YouTube / Twitch.",
  },
  "hist.tipViewers": { ja: "同時視聴", en: "Viewers" },
  "tl.empty": { ja: "この期間に配信はありません。", en: "No streams in this period." },
  "tl.legend": { ja: "帯の色＝タイトル", en: "Bar color = game" },

  // ランキング・記録
  "an.subtitle": {
    ja: "誰が・どの配信が・いつ盛り上がっているか。収集済みデータだけから集計しています（閲覧時に外部APIは呼びません）。",
    en: "Who and which streams are hot, and when. Aggregated from stored data only (no external API calls while viewing).",
  },
  "an.daysOfData": { ja: "データ蓄積", en: "days of data" },
  "an.kpiPeak": { ja: "ピーク同時視聴", en: "Peak viewers" },
  "an.kpiPeakSub": { ja: "期間中の最大", en: "Max in period" },
  "an.kpiHours": { ja: "延べ配信時間", en: "Stream hours" },
  "an.kpiHoursSub": { ja: "配信×時間", en: "streams × hours" },
  "an.kpiChannels": { ja: "配信したch", en: "Active channels" },
  "an.kpiChannelsSub": { ja: "期間内", en: "in period" },
  "an.kpiRecord": { ja: "最高視聴の配信", en: "Top stream" },
  "an.highlights": { ja: "配信ハイライト（最高視聴）", en: "Stream highlights (most watched)" },
  "an.highlightsDesc": {
    ja: "期間内でいちばん見られた配信の記録。ランクや大会の熱い瞬間が並びます。",
    en: "The most-watched streams in the period — ranked play and tournament moments.",
  },
  "an.highlightsEmpty": {
    ja: "この期間の配信記録はまだありません。",
    en: "No stream records for this period yet.",
  },
  "an.highlightsLinkNote": {
    ja: "リンク先：YouTubeは配信アーカイブ動画、Twitchはチャンネルの動画一覧（アーカイブは配信者の設定・保存期間により無い場合があります）。",
    en: "Links: YouTube opens the stream video; Twitch opens the channel's videos tab (VODs may be unavailable depending on the streamer's settings).",
  },
  "an.showAll": { ja: "すべて表示", en: "Show all" },
  "an.showLess": { ja: "閉じる", en: "Show less" },
  "an.untitled": { ja: "（無題）", en: "(untitled)" },
  "an.activity": { ja: "コミュニティの盛り上がり（日別）", en: "Community activity (daily)" },
  "an.activityDesc": {
    ja: "同時視聴者数の推移（日別のピーク／平均）。アップデートや大会の日ほど跳ねます。",
    en: "Daily peak / average concurrent viewers. Spikes on update and tournament days.",
  },
  "an.chartPeak": { ja: "ピーク同時視聴", en: "Peak viewers" },
  "an.chartAvg": { ja: "平均同時視聴", en: "Avg viewers" },
  "an.heatmap": { ja: "配信の時間帯ヒートマップ", en: "Streaming hours heatmap" },
  "an.heatmapDesc": {
    ja: "曜日 × 時間（日本時間）ごとの平均同時配信数。濃いほど配信が多い時間帯です。",
    en: "Average number of concurrent streams by day of week × hour (JST). Darker = more streams.",
  },
  "an.less": { ja: "少", en: "Less" },
  "an.more": { ja: "多", en: "More" },
  "an.leaderboard": { ja: "配信者ランキング（盛り上がり順）", en: "Streamer leaderboard (by watch time)" },
  "an.leaderboardDesc": {
    ja: "延べ視聴時間（同時視聴×時間の合計）で順位付け。YouTube / Twitch の収集頻度差はならして公平に比較しています。",
    en: "Ranked by viewer-hours (concurrent viewers × hours). YouTube / Twitch sampling differences are normalized for fairness.",
  },
  "an.viewerHours": { ja: "視聴h", en: "viewer-h" },
  "an.noDataYet": { ja: "まだデータがありません。", en: "No data yet." },
  "an.pageRank": { ja: "よく見られている配信者ページ", en: "Most-viewed streamer pages" },
  "an.pageRankDesc": {
    ja: "このサイト内の配信者ページが期間中に何人に見られたか。同じ人が何度見ても1人と数えます（全タイトル合算）。",
    en: "How many people opened each streamer's page on this site during the period. Repeat visits from the same person count once (all games combined).",
  },
  "an.pageRankUnit": { ja: "人", en: "people" },
  "an.rankDeltaNote": {
    ja: "▲▼は直前の同じ長さの期間と比べた順位の変動（NEW＝前の期間はランク外）。",
    en: "▲▼ = change in rank vs the preceding period of the same length (NEW = not ranked then).",
  },
  "an.pageRankEmpty": {
    ja: "この期間に見られた配信者ページはまだありません。",
    en: "No streamer pages were viewed in this period yet.",
  },
  "an.newcomers": { ja: "新規参入ch（初観測が最近）", en: "New channels (first seen recently)" },
  "an.newcomersEmpty": { ja: "直近の新規参入はありません。", en: "No new channels recently." },
  "an.firstSeen": { ja: "初観測", en: "First seen" },
  "an.growth": { ja: "登録者の伸び（YouTube・期間内）", en: "Subscriber growth (YouTube, in period)" },
  "an.growthDesc": {
    ja: "期間の最古→最新の登録者数の差。登録者数は3桁単位に丸められています。",
    en: "Change from the oldest to the latest subscriber count in the period. Counts are rounded to 3 significant digits.",
  },
  "an.thChannel": { ja: "チャンネル", en: "Channel" },
  "an.thSubs": { ja: "登録者", en: "Subscribers" },
  "an.thDelta": { ja: "増加", en: "Gain" },
  "an.thGrowth": { ja: "伸び率", en: "Growth" },
  "an.footer": {
    ja: "集計は保存済みデータのみを用い、閲覧時に外部APIは呼び出しません。",
    en: "Aggregations use stored data only; no external APIs are called while viewing.",
  },

  // このアプリについて
  "about.overviewH": { ja: "アプリの概要", en: "Overview" },
  "about.overview": {
    ja: "FEVER LIVE は、いまマリオテニスを配信している YouTube・Twitch のチャンネルを横断で一覧表示する、非公式のファン制作サイトです。配信中のチャンネルをまとめて確認できるほか、視聴者数の推移や配信者ごとの記録もふり返れます。",
    en: "FEVER LIVE is an unofficial fan-made site that shows which YouTube and Twitch channels are streaming Mario Tennis right now, across both platforms. You can also look back on viewer trends and per-streamer records.",
  },
  "about.gamesH": { ja: "対応タイトル", en: "Supported games" },
  "about.games": {
    ja: "マリオテニスフィーバー / マリオテニス エース / マリオテニス64 に対応しています。トップのタブでタイトルごとに絞り込めます。",
    en: "Mario Tennis Fever, Mario Tennis Aces, and Mario Tennis 64 are supported. Use the tabs on the top page to filter by title.",
  },
  "about.featuresH": { ja: "主な機能", en: "Main features" },
  "about.f1": {
    ja: "ライブボード：いま配信中のチャンネルを視聴者数・名前・経過時間で並べ替えて一覧",
    en: "Live board: see who is streaming now, sortable by viewers, name, or uptime",
  },
  "about.f2": {
    ja: "推移：総同時視聴者数のうごきと、どのチャンネルがいつ配信していたかのタイムライン",
    en: "Trends: total concurrent viewers over time, plus a timeline of who streamed when",
  },
  "about.f3": {
    ja: "ランキング・記録：配信ハイライト、配信者ランキング、時間帯ヒートマップ、登録者の伸び",
    en: "Rankings & records: stream highlights, streamer leaderboard, hour-of-day heatmap, and subscriber growth",
  },
  "about.f4": {
    ja: "配信者検索：チャンネルごとの配信傾向（時間帯・曜日）や直近の配信を確認",
    en: "Streamer search: each channel's streaming patterns (hours, days) and recent streams",
  },
  "about.f5": {
    ja: "日本語 / English の切り替え、ダークテーマ、ホーム画面への追加（PWA）",
    en: "Japanese / English toggle, dark theme, and add-to-home-screen (PWA)",
  },
  "about.dataH": { ja: "データについて", en: "About the data" },
  "about.data": {
    ja: "配信情報は本サイトが定期的に収集したスナップショットに基づいています（Twitch は約4分ごと、YouTube は時間帯により約5〜60分ごと）。視聴者数などの数値は収集時点の値をもとにした推定を含みます。ページの閲覧中に外部APIを呼び出すことはありません。",
    en: "Stream data is based on snapshots this site collects periodically (Twitch about every 4 minutes; YouTube every 5–60 minutes depending on the time of day). Figures such as viewer counts include estimates based on those snapshots. No external APIs are called while you browse.",
  },
  "about.creatorH": { ja: "作成者", en: "Creator" },
  "about.creator": {
    ja: "ガメス が個人で開発・運営しています。",
    en: "Developed and run individually by Games.",
  },
  "about.contactH": { ja: "お問い合わせ", en: "Contact" },
  "about.contact": {
    ja: "ご意見・ご要望・不具合のご報告などは、ガメスのX（旧Twitter）のDMまでお気軽にご連絡ください。Xのアカウントは下のリンクまとめページから開けます。",
    en: "For feedback, requests, or bug reports, feel free to reach out via DM to Games on X (formerly Twitter). You can open the X account from the links page below.",
  },
  "about.links": {
    ja: "ガメスのリンクまとめ（X・配信など）",
    en: "Games — links (X, streams, and more)",
  },
  "about.updated": { ja: "最終更新日：2026年8月", en: "Last updated: August 2026" },

  // テーマ切替
  "theme.toLight": { ja: "ライトテーマに切り替え", en: "Switch to light theme" },
  "theme.toDark": { ja: "ダークテーマに切り替え", en: "Switch to dark theme" },
} satisfies Record<string, Entry>;

export type DictKey = keyof typeof DICT;

export function tr(lang: Lang, key: DictKey): string {
  return DICT[key][lang];
}

// 日時系フォーマットで使うIntlロケール
export function intlLocale(lang: Lang): string {
  return lang === "en" ? "en-US" : "ja-JP";
}
