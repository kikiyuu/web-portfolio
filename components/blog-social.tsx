/**
 * Instagram / X / note のアイコン列。
 * href があるものだけリンク。未設定は準備中表示。
 */
const networks = [
  {
    id: "instagram",
    label: "Instagram",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-none stroke-current">
        <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="4" strokeWidth="1.5" />
        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: "x",
    label: "X",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-current">
        <path d="M13.6 10.5 19.4 4h-1.6l-4.7 5.3L9.3 4H4.8l6.1 8.6L4.8 20h1.6l5-5.7L14.7 20h4.5l-5.6-9.5Zm-1.9 2.1-.6-.86-4.5-6.34h1.9l3.7 5.2.6.86 4.7 6.64h-1.9l-3.9-5.5Z" />
      </svg>
    ),
  },
  {
    id: "note",
    label: "note",
    href: "https://note.com/key209",
    icon: (
      // note 公式の n マーク（小さい正円アイコン向け）
      <svg viewBox="0 0 24 24" aria-hidden className="size-4 fill-current">
        <path d="M0 .279c4.623 0 10.953-.235 15.498-.117 6.099.156 8.39 2.813 8.468 9.374.077 3.71 0 14.335 0 14.335h-6.598c0-9.296.04-10.83 0-13.759-.078-2.578-.814-3.807-2.795-4.041-2.097-.235-7.975-.04-7.975-.04v17.84H0Z" />
      </svg>
    ),
  },
] as const;

export function BlogSocialLinks({
  className = "",
  tone = "ink",
  onNavigate,
}: {
  className?: string;
  tone?: "ink" | "footer";
  onNavigate?: () => void;
}) {
  const iconClass =
    tone === "footer"
      ? "inline-flex size-9 items-center justify-center rounded-full border border-foreground/25 text-foreground/80 transition-colors hover:border-orange hover:text-orange"
      : "inline-flex size-10 items-center justify-center rounded-full border border-ink/20 text-ink/70 transition-colors hover:border-orange hover:text-orange";

  return (
    <ul className={`flex items-center gap-3 ${className}`} aria-label="SNS">
      {networks.map((network) => {
        const pending = !("href" in network && network.href);

        return (
          <li key={network.id}>
            {pending ? (
              <span
                role="img"
                aria-label={`${network.label}（準備中）`}
                title={`${network.label}（準備中）`}
                className={iconClass}
              >
                {network.icon}
              </span>
            ) : (
              <a
                href={network.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={network.label}
                title={network.label}
                className={iconClass}
                onClick={onNavigate}
              >
                {network.icon}
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}
