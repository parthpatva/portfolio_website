export function BrandMark() {
  return (
    <span
      aria-hidden
      className="brand-mark"
      title="Parth Patva"
    >
      <svg
        viewBox="0 0 32 32"
        width="100%"
        height="100%"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Angular geometric P — weight in the stem, sharp bowl */}
        <path
          d="M8 5.5h9.2c4.35 0 7.3 2.55 7.3 6.55 0 3.95-2.95 6.5-7.3 6.5H12.4V26.5H8V5.5Zm4.4 3.55v6h4.55c2.2 0 3.45-1.15 3.45-3 0-1.85-1.25-3-3.45-3H12.4Z"
          fill="currentColor"
        />
      </svg>
    </span>
  );
}

export function BrandWordmark({
  className = "",
  showName = true,
}: {
  className?: string;
  showName?: boolean;
}) {
  return (
    <span
      className={`type-body-sm inline-flex items-center gap-2.5 font-semibold tracking-tight text-foreground ${className}`}
    >
      <BrandMark />
      {showName ? (
        <span className="font-display hidden text-[1.05rem] font-extrabold tracking-[-0.05em] uppercase sm:inline">
          Parth Patva
        </span>
      ) : null}
    </span>
  );
}
