import type { ReactNode } from "react";
import Image from "next/image";
import { BlogSocialLinks } from "@/components/blog-social";
import {
  blogCategories,
  blogHref,
  blogListHref,
  formatBlogDate,
  getBlogArchiveYears,
  getBlogCover,
  getBlogExcerpt,
  type BlogCategoryId,
  type BlogPost,
} from "@/content/blog";

export {
  blogCategories,
  blogHref,
  blogListHref,
  formatBlogDate,
  getBlogArchiveYears,
  getBlogCover,
  getBlogExcerpt,
};

export const menus = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Work", href: "/work" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
] as const;

export const workCategories = [
  { id: "web", label: "WEBサイト制作" },
  { id: "update", label: "WEBサイト更新" },
  { id: "app", label: "スマホアプリ開発" },
  { id: "ai", label: "AI駆動開発" },
] as const;

export const works = [
  {
    id: "1",
    n: "01",
    category: "web",
    tag: "Webサイト制作",
    title: "かわせみグループホーム",
    summary: "介護かわせみグループホームのサイトです。",
    scope: "コーディング",
    tools: "HTML / CSS / jQuery",
    url: "https://www.gh-kawasemi.jp/",
    image: "/products/work/w_img_02.png",
    detailImage: "/products/work/w_img_02_detail.png",
  },
  {
    id: "2",
    n: "02",
    category: "web",
    tag: "Webサイト制作",
    title: "円樹 いたばし四葉",
    summary: "有料老人ホーム/高齢者向け住宅「円樹」の公式サイト",
    scope: "コーディング",
    tools: "HTML / CSS / jQuery",
    url: "https://www.enju-kaigo.jp/index.html",
    image: "/products/work/w_img_01.png",
    detailImage: "/products/work/w_img_01_detail.png",
  },
  {
    id: "3",
    n: "03",
    category: "web",
    tag: "LP制作",
    title: "ジョリーパスタ アプリページ",
    summary:
      "おいしいスパゲッティ、ピザが自慢のパスタ専門店・ジョリーパスタのアプリページです",
    scope: "コーディング",
    tools: "HTML / CSS / jQuery",
    url: "https://www.jolly-pasta.co.jp/app/index.html",
    image: "/products/work/w_img_04.png",
    detailImage: "/products/work/w_img_04_detail.png",
  },
  {
    id: "7",
    n: "04",
    category: "web",
    tag: "LP制作",
    title: "ラーメン伝丸 アプリページ",
    summary: "ラーメン伝丸のアプリページです",
    scope: "コーディング",
    tools: "HTML / CSS",
    url: "https://www.gmfoods.co.jp/app/",
    image: "/products/work/w_img_06.png",
    detailImage: "/products/work/w_img_06_detail.png",
  },
  {
    id: "8",
    n: "05",
    category: "web",
    tag: "Webサイト改修",
    title: "SCRUM INC",
    summary: "スクラムの女性ページです",
    scope: "コーディング",
    tools: "WordPress",
    url: "https://scruminc.jp/training/registered-scrum-master-training-for-woman/",
    image: "/products/work/w_img_07.png",
    detailImage: "/products/work/w_img_07_detail.png",
  },
  {
    id: "9",
    n: "06",
    category: "web",
    tag: "Webサイト改修",
    title: "チェプラファーム",
    summary:
      "チェプラファームは、エッセンシャルメディスンを引き継ぎ、届ける 承継事業のスペシャリティーファーマです。",
    scope: "コーディング",
    tools: "TYPO3",
    url: "https://www.cheplapharm.jp/",
    image: "/products/work/w_img_03.png",
    detailImage: "/products/work/w_img_03_detail.png",
  },
  {
    id: "4",
    n: "07",
    category: "update",
    tag: "Webサイト運用・更新",
    title: "すき家サイト",
    summary: "すき家のサイトです",
    scope: "更新・運用",
    tools: "WordPress",
    url: "https://www.sukiya.jp/",
    image: "/products/work/w_u_img_01.png",
    detailImage: "/products/work/w_u_img_01_detail.png",
  },
  {
    id: "5",
    n: "08",
    category: "update",
    tag: "Webサイト運用・更新",
    title: "オリーブの丘サイト",
    summary: "オリーブの丘のサイトです",
    scope: "更新・運用",
    tools: "WordPress",
    url: "https://www.olivenooka.jp/",
    image: "/products/work/w_u_img_04.png",
    detailImage: "/products/work/w_u_img_04_detail.png",
  },
  {
    id: "10",
    n: "09",
    category: "update",
    tag: "Webサイト運用・更新",
    title: "さくらみくらサイト",
    summary: "さくらみくらのサイトです",
    scope: "更新・運用",
    tools: "WordPress",
    url: "https://www.sakuramikura.co.jp/",
    image: "/products/work/w_u_img_05.png",
    detailImage: "/products/work/w_u_img_05_detail.png",
  },
  {
    id: "11",
    n: "10",
    category: "update",
    tag: "Webサイト運用・更新",
    title: "かつ庵サイト",
    summary: "かつ庵のサイトです",
    scope: "更新・運用",
    tools: "WordPress",
    url: "https://www.katsuan.co.jp/",
    image: "/products/work/w_u_img_03.png",
    detailImage: "/products/work/w_u_img_03_detail.png",
  },
  {
    id: "12",
    n: "11",
    category: "update",
    tag: "Webサイト運用・更新",
    title: "熟成焼肉いちばん",
    summary: "熟成焼肉いちばんのサイトです",
    scope: "更新・運用",
    tools: "WordPress",
    url: "https://www.jukusei-ichiban.jp/jp/",
    image: "/products/work/w_u_img_06.png",
    detailImage: "/products/work/w_u_img_06_detail.png",
  },
  {
    id: "13",
    n: "12",
    category: "update",
    tag: "Webサイト運用・更新",
    title: "ジョリーパスタサイト",
    summary: "ジョリーパスタのサイトです",
    scope: "更新・運用",
    tools: "WordPress",
    url: "https://www.jolly-pasta.co.jp/",
    image: "/products/work/w_u_img_02.png",
    detailImage: "/products/work/w_u_img_02_detail.png",
  },
  {
    id: "6",
    n: "13",
    category: "app",
    tag: "スマホアプリ開発",
    title: "Halal Scan Japan",
    summary: "Halal Scan Japanのスマホアプリです",
    scope: "アプリ開発",
    tools: "FlutterFlow",
    url: "https://apps.apple.com/jp/app/halal-scan-japan-%E3%83%8F%E3%83%A9%E3%83%BC%E3%83%AB%E5%88%A4%E5%AE%9A/id6783571622",
    urlLabel: "アプリダウンロードページ",
    image: "/products/work/app_img_01.png",
    imageWidth: 733,
    imageHeight: 233,
    detailImage: "/products/work/app_img_01_detail.png",
    detailWidth: 1109,
    detailHeight: 578,
    logoImage: "/products/work/app_img_01_logo.png",
    logoConcept:
      "イスラムのドームと、日本をイメージした桜、スキャンを重ねたアプリアイコン",
    naturalImages: true,
  },
  {
    id: "14",
    n: "14",
    category: "ai",
    tag: "AI駆動開発",
    title: "PORTFOLIO SITE",
    summary:
      "本ポートフォリオサイト。Cursor活用し、企画・デザイン・実装を進めた個人サイトです。",
    scope: "企画・デザイン調整・実装（AI協働）",
    tools: "Cursor",
    url: "https://kigubox-portfolio.vercel.app",
    image: "/products/work/w_ai_img_01.png",
    detailImage: "/products/work/w_ai_img_01_detail.png",
    detailWidth: 1265,
    detailHeight: 3293,
  },
] as const;

export function BlogSidebar({
  posts,
  activeCategory,
  activeYear,
}: {
  posts: BlogPost[];
  activeCategory?: BlogPost["category"];
  activeYear?: string;
}) {
  const categories = blogCategories.filter((item) => item.id !== "all");
  const years = getBlogArchiveYears(posts);

  return (
    <aside className="space-y-10 text-left">
      <div>
        <h2 className="border-b border-ink/15 pb-3 font-heading text-[11px] tracking-[0.25em] text-orange uppercase">
          Category
        </h2>
        <ul className="mt-4 space-y-3">
          {categories.map((item) => {
            const count = posts.filter(
              (post) => post.category === item.id,
            ).length;

            return (
              <li key={item.id}>
                <a
                  href={blogListHref({ category: item.id })}
                  className={`flex items-baseline justify-between gap-3 text-sm transition-colors hover:text-orange ${
                    activeCategory === item.id ? "text-orange" : ""
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-heading text-[11px] tracking-[0.12em] text-ink/45">
                    ({count})
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      <div>
        <h2 className="border-b border-ink/15 pb-3 font-heading text-[11px] tracking-[0.25em] text-orange uppercase">
          Archive
        </h2>
        <ul className="mt-4 space-y-3">
          {years.map((year) => {
            const count = posts.filter((post) =>
              post.date.startsWith(year),
            ).length;

            return (
              <li key={year}>
                <a
                  href={blogListHref({ year })}
                  className={`flex items-baseline justify-between gap-3 text-sm transition-colors hover:text-orange ${
                    activeYear === year ? "text-orange" : ""
                  }`}
                >
                  <span>{year}年</span>
                  <span className="font-heading text-[11px] tracking-[0.12em] text-ink/45">
                    ({count})
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}

export function BlogVisual({
  src = "/products/blog/journal.jpg",
  className = "aspect-[16/10] w-full",
  alt = "ブログ",
}: {
  src?: string;
  className?: string;
  alt?: string;
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes="(min-width: 1024px) 24rem, (min-width: 640px) 33vw, 100vw"
      />
    </div>
  );
}

export function workHref(id: string) {
  return `/work/${id}`;
}

export function getWork(id: string) {
  return works.find((item) => item.id === id);
}

export const skillCategories = [
  {
    title: "フロントエンド・UI",
    skills: [
      {
        name: "HTML5 / CSS3",
        note: "Web制作会社で、サイトのコーディングとレスポンシブ対応を担当",
        badge: "work",
        icon: "html5.svg",
      },
      {
        name: "React / TypeScript",
        note: "金融系システムで、コンポーネントの影響調査と機能削除を担当",
        badge: "work",
        icon: "react.svg",
      },
      {
        name: "JavaScript / jQuery",
        note: "スライダーなどUIの動きの実装や、既存サイトの機能改修に対応",
        badge: "work",
        icon: "javascript.svg",
      },
    ],
  },
  {
    title: "バックエンド・DB・CMS",
    skills: [
      {
        name: "Java / Spring",
        note: "金融系システムで、業務ロジックの影響調査と機能削除を担当",
        badge: "work",
        icon: "java.svg",
      },
      {
        name: "SQL",
        note: "テストに使うデータの抽出や、検証用クエリの作成に対応",
        badge: "work",
        icon: "sql.svg",
      },
      {
        name: "CMS",
        sub: "(WordPress / TYPO3 / Movable Type)",
        note: "企業サイトの新規構築から、更新・運用保守まで幅広く対応",
        badge: "work",
        icon: "wordpress.svg",
      },
    ],
  },
  {
    title: "アプリ・デザイン・動画",
    skills: [
      {
        name: "FlutterFlow",
        note: "ノーコードツールとして、アプリの構築や画面の試作に活用",
        badge: "work",
        icon: "flutterflow.svg",
      },
      {
        name: "Illustrator / Photoshop",
        note: "サイトで使う画像の加工や、デザイン素材の調整に活用",
        badge: "work",
        icon: "illustrator.svg",
      },
      {
        name: "Premiere Pro / After Effects",
        note: "スクールで、動画編集と基本的なモーション制作を学習",
        badge: "learning",
        icon: "premierepro.svg",
      },
    ],
  },
] as const;

function SkillIcon({ icon }: { icon: string }) {
  return (
    <Image
      src={`/icons/skill/${icon}`}
      alt=""
      width={28}
      height={28}
      aria-hidden
      className="size-7 shrink-0 object-contain lg:size-6 lg:mt-0.5"
    />
  );
}

export function Logo({ priority = false }: { priority?: boolean }) {
  return (
    <a href="/" className="inline-flex shrink-0 items-center">
      <Image
        src="/logo.png"
        alt="Yuya Kigure"
        width={608}
        height={608}
        priority={priority}
        className="size-[10.5vw] sm:size-[4.5vw]"
      />
    </a>
  );
}

export function Placeholder({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center bg-gray-500 text-xs text-white sm:text-sm ${className}`}
    >
      サンプル
    </div>
  );
}

export function SectionLabel({
  children,
  wide = false,
}: {
  children: string;
  wide?: boolean;
}) {
  return (
    <p
      className={`mb-3 font-heading text-[11px] uppercase ${
        wide ? "tracking-[0.55em]" : "tracking-[0.35em]"
      }`}
    >
      <span className="inline-block h-px w-8 translate-y-[-4px] bg-current opacity-40" />
      <span className={`mx-3 ${wide ? "pl-[0.55em]" : ""}`}>{children}</span>
      <span className="inline-block h-px w-8 translate-y-[-4px] bg-current opacity-40" />
    </p>
  );
}

export function Tricolor() {
  return (
    <span className="tricolor" aria-hidden>
      <span />
      <span />
      <span />
    </span>
  );
}

function TricolorStripes() {
  return (
    <>
      <span />
      <span />
      <span />
    </>
  );
}

export function TricolorBar() {
  return (
    <span className="tricolor-bar" aria-hidden>
      <TricolorStripes />
    </span>
  );
}

export function TricolorFrame({ children }: { children: ReactNode }) {
  return (
    <div className="tricolor-frame">
      <div className="tricolor-frame__body">{children}</div>
    </div>
  );
}

export function SectionHeadingRow({
  ja,
  en,
  size = "md",
}: {
  ja: string;
  en?: string;
  size?: "sm" | "md";
}) {
  const heading =
    size === "sm" ? "text-lg sm:text-xl" : "text-2xl sm:text-3xl";

  return (
    <div className="flex items-center gap-3 text-left">
      <TricolorBar />
      <h2 className={`font-sans ${heading}`}>
        {ja}
        {en ? (
          <span className="ml-3 font-heading text-xs tracking-[0.25em] text-ink/45 uppercase sm:ml-4 sm:text-sm">
            — {en} —
          </span>
        ) : null}
      </h2>
    </div>
  );
}

export function TricolorRibbon({
  corner,
  className = "",
}: {
  corner: "tl" | "br";
  className?: string;
}) {
  return (
    <span
      className={`tricolor-ribbon tricolor-ribbon--${corner} ${className}`}
      aria-hidden
    >
      <span />
      <span />
      <span />
    </span>
  );
}

export function NightSky() {
  return (
    <div className="night-sky" aria-hidden>
      <div className="night-sky-milky" />
      <div className="night-sky-stars" />
      <div className="night-sky-stars night-sky-stars--drift" />
      <div className="night-sky-bright" />
      <span className="night-sky-meteor" />
      <span className="night-sky-meteor night-sky-meteor--late" />
    </div>
  );
}

const sectionBtnBase =
  "mt-12 inline-flex items-center gap-3 font-heading text-xs tracking-[0.25em] uppercase transition-colors duration-300";

export function SectionButton({
  href,
  children,
  variant,
}: {
  href: string;
  children: string;
  variant: "navy" | "cream" | "brown";
}) {
  const styles = {
    navy: `${sectionBtnBase} border border-foreground/35 px-8 py-3.5 text-foreground hover:border-orange hover:text-orange`,
    cream: `${sectionBtnBase} border border-ink/30 bg-ink px-8 py-3.5 text-cream hover:border-orange hover:bg-orange`,
    brown: `${sectionBtnBase} border border-foreground/40 px-8 py-3.5 text-foreground hover:border-orange hover:bg-orange hover:text-cream`,
  } as const;

  return (
    <a href={href} className={styles[variant]}>
      {children} <span aria-hidden>→</span>
    </a>
  );
}

export { SiteHeader } from "@/components/site-header";

export function Breadcrumb({
  items,
  className = "bg-cream",
  withRibbon = false,
}: {
  items: readonly { label: string; href?: string }[];
  className?: string;
  /** 左上帯と同じセクション内に置くとき。帯と重ならないよう余白を取る */
  withRibbon?: boolean;
}) {
  return (
    <nav
      aria-label="パンくずリスト"
      className={
        withRibbon
          ? `relative z-10 hidden px-0 pt-6 pb-1 text-left text-ink sm:block ${className}`
          : `hidden ${className} px-4 pt-6 text-ink sm:block sm:px-10 lg:px-16`
      }
    >
      <ol
        className={
          withRibbon
            ? "max-w-6xl pl-[min(32vw,10.5rem)] text-[11px] leading-6 text-ink/55 sm:pl-40"
            : "mx-auto max-w-6xl text-[11px] leading-6 text-ink/55"
        }
      >
        <li className="inline font-heading tracking-[0.18em] uppercase">
          <a href="/" className="hover:text-orange">
            Home
          </a>
        </li>
        {items.map((item) => (
          <li key={item.label} className="inline">
            <span aria-hidden className="px-2 text-ink/30">
              /
            </span>
            {item.href ? (
              <a
                href={item.href}
                className="font-heading tracking-[0.18em] uppercase hover:text-orange"
              >
                {item.label}
              </a>
            ) : (
              <span
                className="font-sans tracking-normal text-ink/80 normal-case"
                aria-current="page"
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

const blogCategoryBadgeClass: Record<BlogCategoryId, string> = {
  life: "border-orange/70 bg-orange/10 text-orange",
  career: "border-brown/55 bg-brown/10 text-brown",
  private: "border-[#166534]/55 bg-[#166534]/10 text-[#166534]",
};

export function BlogCategoryBadge({
  categoryId,
}: {
  categoryId: BlogPost["category"];
}) {
  const category = blogCategories.find((entry) => entry.id === categoryId);

  if (!category || category.id === "all") return null;

  return (
    <span
      className={`inline-block w-fit rounded border px-1.5 py-0.5 text-[11px] leading-none ${blogCategoryBadgeClass[category.id]}`}
    >
      {category.label}
    </span>
  );
}

export function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-brown px-[8%] py-20 text-center text-foreground sm:px-10 lg:px-16"
    >
      <SectionLabel>CONTACT</SectionLabel>
      <h2 className="font-sans text-2xl sm:text-3xl">お問い合わせ</h2>
      <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-foreground/80">
        ご連絡・ご相談はこちらからお気軽にどうぞ。
      </p>
      <SectionButton href="/contact" variant="brown">
        CONTACT
      </SectionButton>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="flex flex-col items-center justify-between gap-4 bg-brown-deep px-[8%] py-6 text-xs sm:flex-row sm:py-6 sm:pl-10 sm:pr-[calc(2.75rem+9.5vw)]">
      <Logo />
      <nav aria-label="Footer" className="hidden sm:block">
        <ul className="flex flex-wrap justify-center gap-4 font-heading tracking-[0.2em] uppercase sm:gap-6">
          {menus.map((item) => (
            <li key={item.name}>
              <a href={item.href} className="hover:text-orange">
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <p className="font-heading text-[11px] tracking-[0.18em] text-foreground/65 sm:hidden">
        © 2026 Yuya Kigure
      </p>
      <BlogSocialLinks tone="footer" className="hidden sm:flex" />
    </footer>
  );
}

const skillBadges = {
  work: { label: "実務経験あり", className: "bg-[#f2dfd2] text-[#884326]" },
  learning: { label: "学習経験あり", className: "bg-[#dce9df] text-[#315b45]" },
} as const;

export function SkillGrid() {
  return (
    <div className="mx-auto mt-10 w-full max-w-lg space-y-9 text-left lg:max-w-4xl">
      {skillCategories.map((category) => (
        <section key={category.title}>
          <h3 className="mb-4 flex items-center gap-4 text-lg font-medium text-brown after:h-px after:flex-1 after:bg-brown/25 sm:text-xl">
            {category.title}
          </h3>
          <ul className="grid gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-3">
            {category.skills.map((skill) => {
              const badge = skillBadges[skill.badge];

              return (
                <li
                  key={skill.name}
                  className="row-span-3 grid grid-rows-subgrid gap-3 rounded-2xl border border-ink/15 bg-paper p-5 lg:px-3.5 lg:py-4"
                >
                  <h4 className="flex min-w-0 items-start gap-2.5 text-[15px] lg:gap-1.5 leading-7 font-medium [overflow-wrap:anywhere]">
                    <SkillIcon icon={skill.icon} />
                    <span className="min-w-0">
                      {skill.name}
                      {"sub" in skill ? " " : null}
                      {"sub" in skill ? (
                        <span className="inline-block text-[11px] leading-5 font-normal whitespace-nowrap text-ink/55 lg:text-[10.5px] lg:tracking-tight">
                          {skill.sub}
                        </span>
                      ) : null}
                    </span>
                  </h4>
                  <span
                    className={`justify-self-start rounded-full px-3 py-1 text-xs font-medium ${badge.className}`}
                  >
                    {badge.label}
                  </span>
                  <p className="text-sm leading-7 text-ink/75">{skill.note}</p>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}

export function WorkVisual({
  src,
  className = "aspect-[16/10] w-full",
  alt = "成果物",
  natural = false,
  width,
  height,
}: {
  src: string;
  className?: string;
  alt?: string;
  /** 画像の縦横比に合わせる（アプリの横長サンプルなど）。固定フレームにしない */
  natural?: boolean;
  width?: number;
  height?: number;
}) {
  if (natural) {
    return (
      <div className={`overflow-hidden bg-cream ${className || "w-full"}`}>
        <Image
          src={src}
          alt={alt}
          width={width ?? 1600}
          height={height ?? 900}
          className="h-auto w-full object-contain"
          sizes="(min-width: 1024px) 32rem, (min-width: 640px) 50vw, 100vw"
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-cream ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        className="object-contain"
        sizes="(min-width: 1024px) 32rem, (min-width: 640px) 50vw, 100vw"
      />
    </div>
  );
}

/** Full-page site capture under the device mockup (same width). */
export function WorkDetailCapture({
  src,
  alt,
  width = 1498,
  height = 3574,
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}) {
  return (
    <div className="w-full overflow-hidden bg-cream">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="h-auto w-full"
        sizes="(min-width: 768px) 48rem, 100vw"
      />
    </div>
  );
}

/** 作品の番号 + タグ（カテゴリ表示）。HOME / 一覧 / 詳細で共通。色は全カテゴリ統一 */
export function WorkTag({
  n,
  tag,
  className = "mt-4",
}: {
  n: string;
  tag: string;
  className?: string;
}) {
  return (
    <p className={className}>
      <span className="inline-block rounded-full bg-orange px-2.5 py-0.5 text-[10px] font-medium tracking-[0.08em] text-white">
        {n} {tag}
      </span>
    </p>
  );
}

export function WorkImage({
  title,
  href,
  src,
  floatOnHover = false,
  natural = false,
  width,
  height,
}: {
  title: string;
  href: string;
  src: string;
  floatOnHover?: boolean;
  natural?: boolean;
  width?: number;
  height?: number;
}) {
  return (
    <a
      href={href}
      aria-label={`${title}の詳細`}
      className={
        floatOnHover
          ? "block transition duration-300 ease-out hover:-translate-y-2 hover:shadow-[0_16px_30px_rgba(42,36,28,0.18)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:shadow-none"
          : undefined
      }
    >
      <WorkVisual
        src={src}
        alt={title}
        natural={natural}
        width={width}
        height={height}
        className={natural ? "w-full" : undefined}
      />
    </a>
  );
}

export function AboutIntroImage() {
  return (
    <div className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden">
      <Image
        src="/products/top_about.jpg"
        alt="自分について"
        fill
        className="object-contain"
        sizes="(min-width: 1024px) 28rem, 100vw"
      />
    </div>
  );
}
