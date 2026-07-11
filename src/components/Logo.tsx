import { useState } from "react";

interface Props {
  name: string;
  domain: string;
  className?: string;
}

// Multiple sources with graceful fallback to initials
export function Logo({ name, domain, className = "" }: Props) {
  const sources = [
    `https://logo.clearbit.com/${domain}`,
    `https://icons.duckduckgo.com/ip3/${domain}.ico`,
    `https://www.google.com/s2/favicons?domain=${domain}&sz=128`,
  ];
  const [idx, setIdx] = useState(0);
  const [failed, setFailed] = useState(false);

  if (failed) {
    const initials = name
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase();
    return (
      <div
        className={`grid h-full w-full place-items-center rounded-md bg-[image:var(--gradient-hero)] text-[11px] font-bold text-primary-foreground ${className}`}
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={sources[idx]}
      alt={`${name} logo`}
      loading="lazy"
      className={`h-full w-full object-contain ${className}`}
      onError={() => {
        if (idx < sources.length - 1) setIdx(idx + 1);
        else setFailed(true);
      }}
    />
  );
}
