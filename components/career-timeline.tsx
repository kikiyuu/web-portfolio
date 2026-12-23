export type CareerItem = {
  year: string;
  title: string;
  body: string;
  /**
   * 所属ラベル。付けるのは所属が変わる最初の項目だけ。
   * 省略した項目は直前と同じ所属の続き（縦線を濃いブラウン・ドット小）として表示する
   */
  company?: string;
};

export function CareerTimeline({ items }: { items: readonly CareerItem[] }) {
  const count = items.length;

  return (
    <ol className="mx-auto mt-14 w-full max-w-lg rounded-2xl border border-ink/15 bg-paper px-4 py-8 sm:px-8 sm:py-10 lg:max-w-4xl lg:px-12 lg:py-12">
      {items.map((item, i) => {
        const isContinuation = i > 0 && !item.company;
        const nextIsContinuation =
          i < count - 1 && !items[i + 1].company;

        return (
          <li
            key={item.year}
            className="grid grid-cols-[0.75rem_minmax(0,1fr)] gap-x-3 pb-9 last:pb-0 sm:grid-cols-[3.5rem_1rem_minmax(0,1fr)] sm:gap-x-4 sm:pb-10"
          >
            <p className="hidden pt-[3px] text-left font-heading text-sm font-medium tracking-[0.16em] text-brown sm:block">
              {item.year}
            </p>

            <div className="relative flex justify-center">
              {i < count - 1 ? (
                <span
                  className={`absolute top-[11px] bottom-[-2.25rem] w-px sm:bottom-[-2.5rem] ${
                    nextIsContinuation ? "bg-brown/50" : "bg-ink/15"
                  }`}
                  aria-hidden
                />
              ) : null}
              <span
                className={`relative z-10 shrink-0 rounded-full ${
                  isContinuation
                    ? "mt-[8px] size-2 bg-brown/60 sm:mt-[10px]"
                    : "mt-[6px] size-3 bg-brown"
                }`}
                aria-hidden
              />
            </div>

            <div className="min-w-0 max-w-[34rem] text-left">
              <div
                className={`mb-2 flex h-6 items-center gap-2.5 ${
                  item.company ? "" : "sm:hidden"
                }`}
              >
                <span className="font-heading text-xs font-medium tracking-[0.14em] text-brown sm:hidden">
                  {item.year}
                </span>
                {item.company ? (
                  <span className="rounded-full bg-[#f2dfd2] px-3 py-1 text-xs font-medium text-[#884326]">
                    {item.company}
                  </span>
                ) : null}
              </div>
              <h3 className="text-[15px] leading-7 font-medium text-ink">
                {item.title}
              </h3>
              <p className="mt-1 text-sm leading-7 text-ink/75">{item.body}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
