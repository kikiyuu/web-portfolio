import { marked } from "marked";

marked.setOptions({
  gfm: true,
  breaks: false,
});

function unwrapHtmlBlocks(html: string) {
  return html
    .replace(/<p>\s*(<img\b[^>]*>)\s*<\/p>/gi, "$1")
    .replace(
      /<p>\s*(<div class="blog-row">[\s\S]*?<\/div>)\s*<\/p>/gi,
      "$1",
    );
}

function wrapImages(html: string) {
  return html.replace(/<img\b([^>]*)>/gi, (_match, attrs: string) => {
    return `<div class="blog-img"><img${attrs}></div>`;
  });
}

/** 記事 Markdown（HTML の画像タグ可）を詳細本文用 HTML にする */
export function renderBlogMarkdown(markdown: string) {
  const raw = marked.parse(markdown, { async: false });
  const html = typeof raw === "string" ? raw : "";
  return wrapImages(unwrapHtmlBlocks(html));
}
