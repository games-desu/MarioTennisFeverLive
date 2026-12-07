"use client";

import { useLang } from "../components/LocaleProvider";

// 連絡手段はXのDMのまま。リンク先はガメスのリンクまとめページに集約する。
const LINKS_URL = "https://games-desu.vercel.app/";

export default function AboutPage() {
  const { lang, t } = useLang();
  const en = lang === "en";

  return (
    <main className="mx-auto max-w-3xl px-4 lg:max-w-6xl 2xl:max-w-7xl py-6 sm:py-10">
      <h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
        {en ? (
          <>
            About FEVER LIVE
          </>
        ) : (
          <>
            FEVER LIVE について
          </>
        )}
      </h1>

      <div className="mt-4 max-w-3xl space-y-5 rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-relaxed text-slate-700 shadow-sm sm:p-6">
        <section>
          <h2 className="mb-2 font-bold text-slate-800">{t("about.overviewH")}</h2>
          <p>{t("about.overview")}</p>
        </section>

        <section>
          <h2 className="mb-2 font-bold text-slate-800">{t("about.gamesH")}</h2>
          <p>{t("about.games")}</p>
        </section>

        <section>
          <h2 className="mb-2 font-bold text-slate-800">{t("about.featuresH")}</h2>
          <ul className="ml-5 list-disc space-y-1">
            <li>{t("about.f1")}</li>
            <li>{t("about.f2")}</li>
            <li>{t("about.f3")}</li>
            <li>{t("about.f4")}</li>
            <li>{t("about.f5")}</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 font-bold text-slate-800">{t("about.dataH")}</h2>
          <p>{t("about.data")}</p>
        </section>

        <section>
          <h2 className="mb-2 font-bold text-slate-800">{t("about.creatorH")}</h2>
          <p>{t("about.creator")}</p>
        </section>

        <section>
          <h2 className="mb-2 font-bold text-slate-800">{t("about.contactH")}</h2>
          <p>{t("about.contact")}</p>
          <p className="mt-2">
            <a
              href={en ? `${LINKS_URL}?lang=en` : LINKS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-brand underline"
            >
              {t("about.links")}
            </a>
          </p>
        </section>

        <section>
          <p className="text-xs text-slate-400">{t("common.disclaimer")}</p>
        </section>

        <p className="border-t border-slate-100 pt-4 text-xs text-slate-400">
          {t("about.updated")}
        </p>
      </div>
    </main>
  );
}
