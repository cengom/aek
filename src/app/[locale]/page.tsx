import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { areas } from "@/content/areas";
import { getAllArticles } from "@/lib/articles";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/site.config";
import { FactsHero } from "@/components/ui/facts-hero";
import { getPathname } from "@/i18n/navigation";
import { ContactBand } from "@/components/ContactBand";
import type { Locale } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, title: t("homeTitle"), description: t("homeDescription"), hrefs: { tr: "/", en: "/" }, absoluteTitle: true });
}

export default async function Home({ params }: Props) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const cta = await getTranslations("cta");
  const a = await getTranslations("areas");
  const art = await getTranslations("articles");
  const approach = (await getTranslations()).raw("approach") as { title: string; text: string }[];
  const articles = getAllArticles().slice(0, 3);
  const href = (p: "/iletisim" | "/calisma-alanlari") => getPathname({ href: p, locale });

  return (
    <>
      <FactsHero
        title={
          <>
            {t("heroTitleA")}
            <span className="text-gold">{t("heroTitleEm")}</span>
            {t("heroTitleB")}
          </>
        }
        body={t("lead")}
        primary={{ label: cta("appointment"), href: href("/iletisim") }}
        secondary={{ label: t("heroSecondary"), href: href("/calisma-alanlari") }}
        image="https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=2000&q=75"
        imageAlt={t("heroImageAlt")}
        cardTitle={t("factsTitle")}
        cardMeta={t("factsMeta")}
        facts={[
          { label: t("factBar"), value: site.bar[locale] },
          { label: t("factReg"), value: site.barNumber },
          { label: t("factAreas"), value: String(areas.length), roll: true, highlight: true },
          { label: t("factLanguages"), value: "Türkçe · English" },
          { label: t("factOffice"), value: site.city },
          { label: t("factHours"), value: t("hoursShort") },
        ]}
      />

      {/* Çalışma alanları — dizin görünümü */}
      <section aria-labelledby="areas-h" className="wrap py-20 md:py-28">
        <div className="grid gap-6 md:grid-cols-12 md:items-end" data-reveal>
          <div className="md:col-span-8">
            <p className="eyebrow">{t("areasEyebrow")}</p>
            <h2 id="areas-h" className="mt-4 max-w-[22ch] text-m-h2 md:text-h2">{t("areasTitle")}</h2>
          </div>
          <div className="md:col-span-4 md:text-right">
            <Link href="/calisma-alanlari" className="link">{t("areasAll")} <span aria-hidden className="arrow">→</span></Link>
          </div>
        </div>
        <ul className="mt-12 border-b border-line-strong md:mt-16">
          {areas.map((ar, i) => (
            <li key={ar.id} data-reveal style={{ transitionDelay: `${i * 50}ms` }}>
              <Link
                href={{ pathname: "/calisma-alanlari/[slug]", params: { slug: ar.slug[locale] } }}
                className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 gap-y-2 border-t border-line-strong py-7 transition-colors duration-200 hover:bg-sand md:grid-cols-[4rem_minmax(0,22rem)_1fr_auto] md:gap-x-8 md:px-4 md:py-9"
              >
                <span className="font-serif text-[1.125rem] italic text-bronze tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-[1.5rem] leading-tight md:text-h3">{ar.name[locale]}</h3>
                <p className="col-start-2 text-ink-muted md:col-start-auto">{ar.short[locale]}</p>
                <span aria-hidden className="arrow col-start-3 row-start-1 text-bronze md:col-start-auto md:row-start-auto">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Çalışma yaklaşımı — sabit başlık, numaralı adımlar */}
      <section aria-labelledby="approach-h" className="bg-sand">
        <div className="wrap grid grid-cols-1 gap-12 py-20 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32" data-reveal>
              <p className="eyebrow">{t("approachEyebrow")}</p>
              <h2 id="approach-h" className="mt-4 max-w-[22ch] text-m-h2 md:text-h2">{t("approachTitle")}</h2>
            </div>
          </div>
          <ol className="lg:col-span-6 lg:col-start-7">
            {approach.map((s, i) => (
              <li key={i} className="grid grid-cols-[4.5rem_1fr] gap-4 border-t border-line-strong py-8 first:border-t-0 first:pt-0 md:grid-cols-[6rem_1fr]" data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
                <span aria-hidden className="font-serif text-[3rem] font-light leading-none text-gold md:text-[4rem]">{i + 1}</span>
                <div>
                  <p className="sr-only">{a("step")} {i + 1}</p>
                  <h3 className="text-h4 md:text-h3">{s.title}</h3>
                  <p className="mt-2 text-ink-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Hakkımda — ortalanmış alıntı */}
      <section aria-labelledby="about-h" className="wrap py-20 text-center md:py-32" data-reveal>
        <p className="eyebrow">{t("aboutEyebrow")}</p>
        <blockquote className="mx-auto mt-8 max-w-[30ch] font-serif text-[1.75rem] font-light italic leading-snug md:text-[2.5rem]">
          “{t("aboutQuote")}”
        </blockquote>
        <span aria-hidden className="mx-auto mt-10 block h-px w-16 bg-gold" />
        <h2 id="about-h" className="mt-6 text-h4">Av. Aleyna Elif Karaoğlu</h2>
        <p className="mx-auto mt-4 max-w-[58ch] text-ink-muted">
          {locale === "tr"
            ? "[Hukuk fakültesi] mezunu. [X] yıldır İstanbul Barosu’na kayıtlı olarak aile, yabancılar ve gayrimenkul hukuku başta olmak üzere bireysel uyuşmazlıklarda çalışıyor. Türkçe ve İngilizce görüşme yapıyor."
            : "Graduate of [Law School]. Registered with the Istanbul Bar Association for [X] years, working mainly on family, immigration and real estate matters for individuals. Consultations in English and Turkish."}
        </p>
        <Link href="/hakkimda" className="link mt-8 inline-block">{t("aboutMore")} <span aria-hidden className="arrow">→</span></Link>
      </section>

      {/* Son makaleler — kartlar */}
      <section aria-labelledby="articles-h" className="border-t border-line bg-paper">
        <div className="wrap py-20 md:py-28">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end" data-reveal>
            <div>
              <p className="eyebrow">{t("articlesEyebrow")}</p>
              <h2 id="articles-h" className="mt-4 text-m-h2 md:text-h2">{t("articlesTitle")}</h2>
            </div>
            <Link href="/makaleler" className="link self-start md:self-auto">{t("articlesAll")} <span aria-hidden className="arrow">→</span></Link>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {articles.map((ar, i) => {
              const area = areas.find((x) => x.id === ar.category);
              return (
                <li key={ar.slug} data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
                  <Link
                    href={{ pathname: "/makaleler/[slug]", params: { slug: ar.slug } }}
                    locale="tr"
                    hrefLang="tr"
                    className="group flex h-full flex-col rounded-[10px] border border-line bg-ivory p-7 transition-colors duration-200 hover:border-line-strong"
                  >
                    <span className="eyebrow">{area?.name[locale]}</span>
                    <span className="mt-5 font-serif text-[1.375rem] leading-snug transition-colors duration-200 group-hover:text-bronze" lang="tr">{ar.title}</span>
                    <span className="mt-auto flex items-center justify-between pt-8 text-small text-ink-muted">
                      {art("readingTime", { minutes: ar.readingMinutes })}
                      <span aria-hidden className="arrow text-bronze">→</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
