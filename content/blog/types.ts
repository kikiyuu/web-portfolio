export const blogCategories = [
  { id: "all", label: "All" },
  { id: "life", label: "考えたこと" },
  { id: "career", label: "仕事" },
  { id: "private", label: "プライベート" },
] as const;

export type BlogCategoryId = Exclude<
  (typeof blogCategories)[number]["id"],
  "all"
>;

export type BlogPost = {
  /** URL: /blog/{id} — details_1.md なら通常 "1" */
  id: string;
  category: BlogCategoryId;
  title: string;
  date: string;
  /** 一覧・詳細ヒーロー用。なければ /products/blog/journal.jpg */
  image?: string;
  /** meta description / 抜粋。なければ title */
  excerpt?: string;
  /** false で非公開（一覧・Home・詳細・サイトマップから除外）。省略時は公開 */
  published?: boolean;
};

export type BlogPostDetail = BlogPost & {
  /** Markdown を HTML にしたもの */
  html: string;
};
