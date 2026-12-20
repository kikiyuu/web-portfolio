export function BlogBody({ html }: { html: string }) {
  return (
    <div
      className="blog-body mt-10 space-y-8 text-[0.9375rem] leading-8 text-ink"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
