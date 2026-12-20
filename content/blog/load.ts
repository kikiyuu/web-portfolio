import fs from "node:fs";
import path from "node:path";
import { renderBlogMarkdown } from "./markdown";
import {
  blogCategories,
  type BlogCategoryId,
  type BlogPost,
  type BlogPostDetail,
} from "./types";

const blogDir = path.join(process.cwd(), "content/blog");
const postFile = /^details_\d+\.md$/;
const categoryIds = new Set(
  blogCategories.filter((item) => item.id !== "all").map((item) => item.id),
);

type FrontmatterValue = string | boolean;

function parseScalar(raw: string): FrontmatterValue {
  const value = raw.trim();

  if (value === "true") return true;
  if (value === "false") return false;

  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1);
  }

  return value;
}

function parseFrontmatter(source: string) {
  const normalized = source.replace(/^\uFEFF/, "");

  if (!normalized.startsWith("---")) {
    throw new Error("Blog markdown must start with frontmatter");
  }

  const end = normalized.indexOf("\n---", 3);

  if (end === -1) {
    throw new Error("Blog markdown frontmatter is not closed");
  }

  const header = normalized.slice(3, end).trim();
  const body = normalized.slice(end + 4).replace(/^\r?\n/, "");
  const data: Record<string, FrontmatterValue> = {};

  for (const line of header.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const split = trimmed.indexOf(":");
    if (split === -1) continue;

    const key = trimmed.slice(0, split).trim();
    data[key] = parseScalar(trimmed.slice(split + 1));
  }

  return { data, body };
}

function asString(value: FrontmatterValue | undefined, key: string, file: string) {
  if (typeof value !== "string" || value.length === 0) {
    throw new Error(`${file}: frontmatter "${key}" is required`);
  }
  return value;
}

function asCategory(value: FrontmatterValue | undefined, file: string): BlogCategoryId {
  const category = asString(value, "category", file);

  if (!categoryIds.has(category as BlogCategoryId)) {
    throw new Error(`${file}: unknown category "${category}"`);
  }

  return category as BlogCategoryId;
}

function readPost(file: string): BlogPostDetail {
  const source = fs.readFileSync(path.join(blogDir, file), "utf8");
  const { data, body } = parseFrontmatter(source);
  const published =
    typeof data.published === "boolean" ? data.published : data.published !== "false";

  return {
    id: asString(data.id, "id", file),
    category: asCategory(data.category, file),
    title: asString(data.title, "title", file),
    date: asString(data.date, "date", file),
    image: typeof data.image === "string" ? data.image : undefined,
    excerpt: typeof data.excerpt === "string" ? data.excerpt : undefined,
    published,
    html: renderBlogMarkdown(body),
  };
}

function comparePosts(a: BlogPost, b: BlogPost) {
  if (a.date === b.date) return Number(b.id) - Number(a.id);
  return a.date < b.date ? 1 : -1;
}

function loadAllPosts() {
  return fs
    .readdirSync(blogDir)
    .filter((file) => postFile.test(file))
    .map(readPost)
    .sort(comparePosts);
}

function toListItem(post: BlogPostDetail): BlogPost {
  return {
    id: post.id,
    category: post.category,
    title: post.title,
    date: post.date,
    image: post.image,
    excerpt: post.excerpt,
    published: post.published,
  };
}

/** 公開中の記事のみ（一覧・Home・詳細・サイトマップはこれを使う） */
export function getPublishedBlogs(): BlogPost[] {
  return loadAllPosts()
    .filter((post) => post.published !== false)
    .map(toListItem);
}

export function getBlogDetail(id: string) {
  return loadAllPosts().find(
    (post) => post.id === id && post.published !== false,
  );
}
