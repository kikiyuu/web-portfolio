export type CareerItem = {
  year: string;
  title: string;
  body: string;
  /**
   * 所属ラベル。付けるのは所属が変わる最初の項目だけ。
   * 省略した項目は直前と同じ所属の続き（縦線オレンジ・ドット小）として表示する
   */
  company?: string;
};

export function CareerTimeline({ items }: { items: readonly CareerItem[] }) {
  const count = items.length;

  return (
    <ol className="mx-auto mt-14 w-full max-w-lg lg:max-w-4xl">
      {items.map((item, i) => {
        const isContinuation = i > 0 && !item.company;
        const nextIsContinuation =
          i < count - 1 && !items[i + 1].company;

        return (
          <li
            key={item.year}
            className="grid grid-cols-[2.75rem_0.75rem_minmax(0,1fr)] gap-x-3 pb-10 last:pb-0 sm:grid-cols-[3.5rem_1rem_minmax(0,1fr)] sm:gap-x-4 sm:pb-12"
          >
            <p className="pt-0.5 text-left font-heading text-[11px] tracking-[0.12em] text-ink/65 sm:text-sm sm:tracking-[0.16em]">
              {item.year}
            </p>

            <div className="relative flex justify-center">
              {i < count - 1 ? (
                <span
                  className={`absolute top-2 bottom-[-2.5rem] w-px sm:bottom-[-3rem] ${
                    nextIsContinuation ? "bg-orange/60" : "bg-ink/20"
                  }`}
                  aria-hidden
                />
              ) : null}
              <span
                className={`relative z-10 shrink-0 rounded-full bg-orange ${
                  isContinuation
                    ? "mt-2 size-1.5 sm:mt-2 sm:size-2"
                    : "mt-1.5 size-2.5 sm:size-3"
                }`}
                aria-hidden
              />
            </div>

            <div className="min-w-0 text-left">
              {item.company ? (
                <p className="mb-2 inline-block rounded-full border border-orange/50 px-3 py-0.5 font-heading text-[10px] tracking-[0.12em] text-orange sm:text-[11px]">
                  {item.company}
                </p>
              ) : null}
              <h3 className="text-sm leading-snug text-ink sm:text-base">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-7 text-ink/70">{item.body}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
