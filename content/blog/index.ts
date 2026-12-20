import { blogCategories, type BlogPost } from "./types";

export {
  blogCategories,
  type BlogCategoryId,
  type BlogPost,
  type BlogPostDetail,
} from "./types";

export function blogHref(id: string) {
  return `/blog/${id}`;
}

export function formatBlogDate(date: string) {
  const [year, month, day] = date.split(".");
  return `${year}年${Number(month)}月${Number(day)}日`;
}

export function getBlogArchiveYears(posts: BlogPost[]) {
  const years = new Set(posts.map((item) => item.date.slice(0, 4)));
  return [...years].sort((a, b) => Number(b) - Number(a));
}

export function getBlogExcerpt(post: BlogPost) {
  return post.excerpt ?? post.title;
}

export function getBlogCover(post: BlogPost) {
  return post.image ?? "/products/blog/journal.jpg";
}

export function blogListHref({
  category,
  year,
}: {
  category?: (typeof blogCategories)[number]["id"];
  year?: string;
} = {}) {
  const params = new URLSearchParams();

  if (category && category !== "all") {
    params.set("category", category);
  }

  if (year) {
    params.set("year", year);
  }

  const query = params.toString();
  return query ? `/blog?${query}` : "/blog";
}
