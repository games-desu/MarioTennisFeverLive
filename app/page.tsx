"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import StreamList from "./components/StreamList";
import YesterdayHighlights from "./components/YesterdayHighlights";
import TournamentSpotlight from "./components/TournamentSpotlight";
import { useLang } from "./components/LocaleProvider";
import type { StreamSnapshot } from "@/lib/types";
import { GAMES, gameLabel, gameFullName, type GameId } from "@/lib/games";
import type { Lang } from "@/lib/i18n";
import { TAGS, streamTags, tagLabel, type TagId } from "@/lib/tags";

type SortKey = "viewers" | "name" | "elapsed";
const SORT_KEYS = {
  viewers: "sort.viewers",
  name: "sort.name",
  elapsed: "sort.elapsed",
} as const;
const HL_WAIT_MS = 2_000; // 0件のとき、昨日の見どころが届くのを待つ上限
const REFRESH_MS = 60_000; // 1分ごとに自動更新（Supabaseを読むだけ。外部APIは叩かない）

function relativeTime(iso: string | null, lang: Lang): string {
  if (!iso) return "—";
  const diff = Date.now() - new Date(iso).getTime();
  const min = Math.floor(diff / 60000);
  if (lang === "en") {
    if (min < 1) return "just now";
    if (min < 60) return `${min}m ago`;
    const h = Math.floor(min / 60);
    return `${h}h ${min % 60}m ago`;
  }
  if (min < 1) return "たった今";
  if (min < 60) return `${min}分前`;
  const h = Math.floor(min / 60);
  return `${h}時間${min % 60}分前`;
}

// ピーク時刻などを JST の HH:mm で表示（閲覧者のタイムゾーンに依存しない）。
function jstTime(iso: string | null): string {
  if (!iso) return "";
  return new Date(iso).toLocaleTimeString("ja-JP", {
    timeZone: "Asia/Tokyo",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export default function Home() {
  const { lang, t } = useLang();
  const [youtube, setYoutube] = useState<StreamSnapshot[]>([]);
  const [twitch, setTwitch] = useState<StreamSnapshot[]>([]);
  const [capturedAt, setCapturedAt] = useState<string | null>(null);
  const [capturedYouTube, setCapturedYouTube] = useState<string | null>(null);
  const [capturedTwitch, setCapturedTwitch] = useState<string | null>(null);
  const [previousTotal, setPreviousTotal] = useState<number | null>(null);
  const [peakViewers, setPeakViewers] = useState<number | null>(null);
  const [peakAt, setPeakAt] = useState<string | null>(null);
  const [sortKey, setSortKey] = useState<SortKey>("viewers");
  const [game, setGame] = useState<"all" | GameId>("all"); // タイトル切り替え（既定=全タイトル）
  const [loadedGame, setLoadedGame] = useState<"all" | GameId>("all"); // いま手元にあるデータのタイトル（切り替え直後は game とずれる）
  const [tag, setTag] = useState<TagId | null>(null); // タグでの絞り込み（null=絞り込まない）
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<boolean>(false);
  const [hlSettled, setHlSettled] = useState(false); // 昨日の見どころを一度読み終えたか（待ち切れなかったときも true）
  const onHlSettled = useCallback(() => setHlSettled(true), []);
  const [isAdmin, setIsAdmin] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const load = useCallback(async () => {
    try {
      const gq = game === "all" ? "" : `?game=${game}`;
      // no-store だとブラウザがCDNのキャッシュを迂回しかねないので既定のまま投げる。
      // 応答が max-age=0 なので、ブラウザは毎回CDNに問い合わせる（古い内容は掴まない）。
      const res = await fetch(`/api/streams${gq}`);
      if (!res.ok) throw new Error(`fetch failed (${res.status})`);
      const data = await res.json();
      setYoutube(data.youtube ?? []);
      setTwitch(data.twitch ?? []);
      setCapturedAt(data.captured_at ?? null);
      setCapturedYouTube(data.captured_at_youtube ?? null);
      setCapturedTwitch(data.captured_at_twitch ?? null);
      setPreviousTotal(data.previous_total ?? null);
      setPeakViewers(data.peak_viewers ?? null);
      setPeakAt(data.peak_at ?? null);
      setLoadedGame(game);
      setError(false);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [game]);

  // 自動更新は「タブが見えているあいだだけ」。
  // 以前は表示状態に関係なく回していたため、開きっぱなしのタブが誰も見ていない時間帯も
  // 1分ごとに叩き続け、Vercelの Active CPU の最大の消費源になっていた。
  // 裏に回ったら止め、戻ってきたら即座に1回読み直してから再開する。
  useEffect(() => {
    const stop = () => {
      if (!timer.current) return;
      clearInterval(timer.current);
      timer.current = null;
    };
    const start = () => {
      if (timer.current) return;
      timer.current = setInterval(load, REFRESH_MS);
    };
    const onVisibility = () => {
      if (document.hidden) stop();
      else {
        load();
        start();
      }
    };

    load();
    if (!document.hidden) start();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [load]);

  // 見どころが遅いときは待ち切らずに、0件の画面を先に出す
  useEffect(() => {
    if (loading || hlSettled) return;
    const id = setTimeout(onHlSettled, HL_WAIT_MS);
    return () => clearTimeout(id);
  }, [loading, hlSettled, onHlSettled]);

  // ログイン済み（管理者）のときだけ、管理ページへのボタンを表示する。
  // 認証Cookieは httpOnly でJSから読めないため、保護APIの応答で判定する。
  useEffect(() => {
    fetch("/api/admin/me", { cache: "no-store" })
      .then((r) => setIsAdmin(r.ok))
      .catch(() => setIsAdmin(false));
  }, []);

  const ytViewers = youtube.reduce((s, x) => s + (x.viewers ?? 0), 0);
  const twViewers = twitch.reduce((s, x) => s + (x.viewers ?? 0), 0);
  const grandTotal = ytViewers + twViewers;
  const streamCount = youtube.length + twitch.length;
  // 0件のときは、見どころもそろってから一度に切り替える（別々に出すと、読んでいる途中で画面が2回動く）
  const pending = loading || (streamCount === 0 && !hlSettled);
  // 配信が0件（読み込み中は除く）。0ばかりの枠と並び替えを引っ込め、昨日の見どころを前に出す
  const isEmpty = !pending && streamCount === 0;
  // タイトルを絞っているときは、ほかのタイトルの配信まで無いように読めないよう名前を入れる
  const emptyGame = GAMES.find((g) => g.id === loadedGame);
  const emptyText = !emptyGame
    ? t("list.empty")
    : lang === "en"
      ? `No ${gameLabel(emptyGame, lang)} channels are live right now.`
      : `${gameLabel(emptyGame, lang)}の配信はいまありません。`;
  const ytPct = grandTotal > 0 ? (ytViewers / grandTotal) * 100 : 0;
  const twPct = grandTotal > 0 ? (twViewers / grandTotal) * 100 : 0;
  // 前回取得からの増減（前回値が取れているときだけ表示）
  const delta = previousTotal != null ? grandTotal - previousTotal : null;

  // タグごとの配信数。いま1本も無いタグのボタンは出さない。
  const tagCounts = new Map<TagId, number>();
  for (const s of [...youtube, ...twitch]) {
    for (const id of streamTags(s.title)) tagCounts.set(id, (tagCounts.get(id) ?? 0) + 1);
  }
  const liveTags = TAGS.filter((x) => tagCounts.has(x.id));
  // 選んでいたタグの配信が全部終わったら、空の一覧を見せずに絞り込みを外す
  const activeTag = tag && tagCounts.has(tag) ? tag : null;

  // 人数・配信数・本日ピークの枠。スマホは一覧の上、PC は右の列に出す
  const scoreboard = (
    <>
        {/* ヒーロー：いま配信中の合算視聴者＋前回比＋プラットフォーム内訳 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-baseline">
            <span className="text-xs text-slate-500">{t("home.liveNow")}</span>
            {delta !== null && (
              <span
                title={t("home.vsLastTitle")}
                className={`ml-auto text-xs font-bold tabular-nums ${
                  delta > 0 ? "text-emerald-600" : delta < 0 ? "text-amber-600" : "text-slate-400"
                }`}
              >
                {delta > 0 ? `▲ +${delta}` : delta < 0 ? `▼ ${Math.abs(delta)}` : "→ ±0"}
                <span className="ml-1 font-normal text-slate-400">{t("home.vsLast")}</span>
              </span>
            )}
          </div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="font-num text-[44px] font-extrabold tabular-nums leading-none text-slate-900 sm:text-[56px]">
              {grandTotal.toLocaleString("ja-JP")}
            </span>
            <span className="text-sm text-slate-500">{t("home.watching")}</span>
          </div>
          {/* プラットフォーム内訳バー */}
          <div className="mt-3 flex h-1.5 overflow-hidden rounded-full bg-slate-100">
            <div className="bg-youtube" style={{ width: `${ytPct}%` }} />
            <div className="bg-twitch" style={{ width: `${twPct}%` }} />
          </div>
          <div className="mt-1.5 flex gap-3 text-[11px]">
            <span className="inline-flex items-center gap-1 text-youtube">
              <span className="h-1.5 w-1.5 rounded-full bg-youtube" />
              YouTube <span className="font-bold tabular-nums">{ytViewers.toLocaleString("ja-JP")}</span>
            </span>
            <span className="inline-flex items-center gap-1 text-twitch">
              <span className="h-1.5 w-1.5 rounded-full bg-twitch" />
              Twitch <span className="font-bold tabular-nums">{twViewers.toLocaleString("ja-JP")}</span>
            </span>
          </div>
        </div>

        {/* 配信数 ・ 本日ピーク */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
            <div className="text-xs text-slate-500">{t("home.streams")}</div>
            <div className="mt-0.5 font-num text-[34px] font-extrabold tabular-nums leading-tight text-slate-900">
              {streamCount}
              {lang === "ja" && <span className="ml-1 text-xs font-normal text-slate-400">本</span>}
            </div>
            <div className="mt-0.5 text-[11px] text-slate-400">
              YouTube {youtube.length}・Twitch {twitch.length}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
            <div className="text-xs text-slate-500">{t("home.todayPeak")}</div>
            <div className="mt-0.5 font-num text-[34px] font-extrabold tabular-nums leading-tight text-slate-900">
              {peakViewers != null ? peakViewers.toLocaleString("ja-JP") : "—"}
              {lang === "ja" && <span className="ml-1 text-xs font-normal text-slate-400">人</span>}
            </div>
            <div className="mt-0.5 text-[11px] text-slate-400">
              {peakAt
                ? lang === "en"
                  ? `around ${jstTime(peakAt)} JST`
                  : `${jstTime(peakAt)} ごろ`
                : t("home.counting")}
            </div>
          </div>
        </div>
      </>
  );

  return (
    <main className="mx-auto max-w-3xl px-4 py-6 sm:py-10 lg:max-w-6xl 2xl:max-w-7xl">
      {/* ヘッダー */}
      <header className="mb-5">
        {/* 更新状態のピル(配信中は赤いLIVE)と管理者リンク。サイト名とページの行き先は共通ヘッダーにある */}
        <div className="mb-3 flex flex-wrap items-center gap-2">
            {/* 更新状態のピル。配信中は赤いLIVE、0件なら控えめに更新時刻だけ表示 */}
            {streamCount > 0 ? (
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-red-50 px-2.5 py-1 text-[11px] font-bold text-red-600">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-red-500" />
                </span>
                LIVE
                <span className="font-normal text-red-400">・{relativeTime(capturedAt, lang)}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-500">
                {t("home.updated")} {relativeTime(capturedAt, lang)}
              </span>
            )}
            {isAdmin && (
              <Link
                href="/admin"
                className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 shadow-sm transition-colors hover:bg-slate-50"
              >
                {t("home.admin")}
              </Link>
            )}
        </div>
        <h1 className="text-2xl font-black leading-tight tracking-tight text-slate-900 sm:text-3xl">
          {t("home.title")}
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-500">
          {lang === "en" ? (
            <>
              Tracking live Mario Tennis series streams (
              {GAMES.map((g) => gameLabel(g, lang)).join(", ")}) across YouTube and Twitch.
            </>
          ) : (
            <>
              YouTube と Twitch を横断して、いま配信中のマリオテニス シリーズ（
              {GAMES.map((g) => g.label).join("・")}）を集計。
            </>
          )}
        </p>
        <ul className="mt-2 max-w-3xl space-y-1 text-xs leading-relaxed text-slate-400">
          {lang === "en" ? (
            <>
              <li>
                <span className="font-bold text-youtube">YouTube</span>: live streams whose title
                contains a game name (
                {GAMES.map((g) => `“${gameFullName(g, lang)}”`).join(", ")}; Japanese titles and
                spacing variants also match)
              </li>
              <li>
                <span className="font-bold text-twitch">Twitch</span>: live streams in the game
                categories {GAMES.map((g) => `“${g.twitchCategory}”`).join(", ")}
              </li>
            </>
          ) : (
            <>
              <li>
                <span className="font-bold text-youtube">YouTube</span>：タイトルに各ゲーム名（
                {GAMES.map((g) => `「${g.fullName}」`).join("")}
                ）を含むライブ配信（語間の空白や英語表記も対象）
              </li>
              <li>
                <span className="font-bold text-twitch">Twitch</span>：配信カテゴリ（ゲーム）が
                {GAMES.map((g) => `「${g.twitchCategory}」`).join("")}
                のライブ配信
              </li>
            </>
          )}
        </ul>
      </header>

      {/* PC(lg 以上)は左に配信一覧、右に人数と昨日の見どころ。スマホは枠を消して order で今までの縦の順に並べる。
          0件のときは PC でも左右の枠を消し、見どころを左の広い列に置く（人数は右のまま）。
          見どころの部品は置き場所を CSS で変えるだけなので、作り直し（再取得）は起きない */}
      <div
        className={`flex flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start lg:gap-x-6 ${
          isEmpty ? "lg:grid-rows-[auto_auto_auto_1fr]" : ""
        }`}
      >
      <div className={`contents ${isEmpty ? "" : "lg:block lg:min-w-0"}`}>
      {/* タイトル切り替えタブ */}
      <div className="order-1 mb-4 flex flex-wrap items-center gap-1 lg:order-none lg:col-start-1">
        <button
          onClick={() => setGame("all")}
          className={`rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
            game === "all"
              ? "chip-on"
              : "border-slate-200 bg-white text-slate-500 hover:text-slate-700"
          }`}
        >
          {t("common.all")}
        </button>
        {GAMES.map((g) => (
          <button
            key={g.id}
            onClick={() => setGame(g.id)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
              game === g.id
                ? g.badgeClass
                : "border-slate-200 bg-white text-slate-500 hover:text-slate-700"
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${g.dotClass}`} />
            {gameLabel(g, lang)}
          </button>
        ))}
      </div>

      {/* スコアボード(スマホではここ。PC では右の列に同じものを出す) */}
      {!isEmpty && <div className="order-2 mb-5 space-y-2.5 lg:hidden">{scoreboard}</div>}

      {/* 大会看板（SENSEKI FEVER）に登録された大会の時間帯だけ出る特設枠 */}
      <div className="order-3 lg:order-none lg:col-start-1">
        <TournamentSpotlight streams={[...youtube, ...twitch]} game={game} />
      </div>

      {/* コントロール（並べるものが無い0件のときは出さない） */}
      {!isEmpty && (
      <div className="order-4 mb-4 flex flex-wrap items-center gap-y-2 px-1 lg:order-none">
        <div className="flex flex-wrap items-center gap-1">
          <span className="mr-1 text-xs text-slate-400">{t("home.sort")}</span>
          {(["viewers", "name", "elapsed"] as const).map((k) => (
            <button
              key={k}
              onClick={() => setSortKey(k)}
              className={`rounded-full border px-3 py-1 text-xs font-bold transition-colors ${
                sortKey === k
                  ? "chip-on"
                  : "border-slate-200 bg-white text-slate-500 hover:text-slate-700"
              }`}
            >
              {t(SORT_KEYS[k])}
            </button>
          ))}
        </div>
        {/* タグで絞り込み（上の人数・配信数は絞り込まず全体のまま） */}
        {liveTags.length > 0 && (
          <div className="flex w-full flex-wrap items-center gap-1">
            <span className="mr-1 text-xs text-slate-400">{t("home.filter")}</span>
            <button
              onClick={() => setTag(null)}
              className={`rounded-full border px-3 py-1 text-xs font-bold transition-colors ${
                activeTag === null
                  ? "chip-on"
                  : "border-slate-200 bg-white text-slate-500 hover:text-slate-700"
              }`}
            >
              {t("common.all")}
            </button>
            {liveTags.map((x) => (
              <button
                key={x.id}
                onClick={() => setTag(activeTag === x.id ? null : x.id)}
                className={`rounded-full border px-3 py-1 text-xs font-bold transition-colors ${
                  activeTag === x.id
                    ? "chip-on"
                    : "border-slate-200 bg-white text-slate-500 hover:text-slate-700"
                }`}
              >
                {tagLabel(x, lang)}
                <span className="ml-1 font-normal tabular-nums opacity-70">{tagCounts.get(x.id)}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      )}

      <div className="order-5 lg:order-none lg:col-start-1">
      {error && (
        <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {t("common.fetchError")}
        </div>
      )}

      {pending ? (
        <div className="py-16 text-center text-slate-400">{t("common.loading")}</div>
      ) : isEmpty ? (
        // 取得に失敗しているときは「配信はない」と言い切れないので、上のエラーだけを見せる
        !error && (
          <div>
            <p className="text-[15px] font-bold text-slate-900">{emptyText}</p>
            {/* PC は右の枠に本日ピークがあるので、スマホだけ添える */}
            {peakViewers != null && peakViewers > 0 && peakAt && (
              <p className="mt-1 text-xs text-slate-500 lg:hidden">
                {lang === "en"
                  ? `Today's peak was ${peakViewers.toLocaleString("en-US")} viewers around ${jstTime(peakAt)} JST.`
                  : `今日のピークは ${jstTime(peakAt)} ごろの ${peakViewers.toLocaleString("ja-JP")}人です。`}
              </p>
            )}
          </div>
        )
      ) : (
        <StreamList
          streams={[...youtube, ...twitch]}
          sortKey={sortKey}
          capturedAt={capturedAt}
          showGameBadge={game === "all"}
          tag={activeTag}
        />
      )}
      </div>
      </div>

      <div className={`contents ${isEmpty ? "" : "lg:sticky lg:top-4 lg:block"}`}>
        <div className="order-2 hidden space-y-2.5 lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:block">
          {scoreboard}
        </div>
        <div className="order-6 lg:order-none lg:col-start-1">
          <YesterdayHighlights game={game} compact={!isEmpty} hold={pending} onSettled={onHlSettled} />
        </div>
      </div>
      </div>

      <footer className="mt-8 space-y-3 border-t border-slate-200 pt-4">
        {/* 取得・更新タイミング（サーバーの収集と、この画面の再読込は別物） */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs leading-relaxed text-slate-500">
          <div className="mb-2 font-bold text-slate-600">{t("home.timingTitle")}</div>
          <ul className="space-y-1.5">
            <li className="flex flex-wrap items-baseline gap-x-2">
              <span className="w-24 shrink-0 font-bold text-youtube">{t("home.ytFetch")}</span>
              <span className="tabular-nums text-slate-600">
                {t("home.last")} {relativeTime(capturedYouTube, lang)}
              </span>
              <span className="text-slate-400">{t("home.ytFetchDesc")}</span>
            </li>
            <li className="flex flex-wrap items-baseline gap-x-2">
              <span className="w-24 shrink-0 font-bold text-twitch">{t("home.twFetch")}</span>
              <span className="tabular-nums text-slate-600">
                {t("home.last")} {relativeTime(capturedTwitch, lang)}
              </span>
              <span className="text-slate-400">{t("home.twFetchDesc")}</span>
            </li>
            <li className="flex flex-wrap items-baseline gap-x-2">
              <span className="w-24 shrink-0 font-bold text-slate-600">{t("home.screenRefresh")}</span>
              <span className="tabular-nums text-slate-600">{t("home.every1min")}</span>
              <span className="text-slate-400">{t("home.refreshDesc")}</span>
            </li>
          </ul>
          <p className="mt-2 text-slate-400">{t("home.viewersNote")}</p>
        </div>
        <p className="text-xs leading-relaxed text-slate-500">{t("common.disclaimer")}</p>
        <Link
          href="/about"
          className="inline-block text-xs font-bold text-slate-500 underline underline-offset-2 transition-colors hover:text-brand"
        >
          {t("nav.about")}
        </Link>
      </footer>
    </main>
  );
}
