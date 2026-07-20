function CustomA({ heightClass }: { heightClass: string }) {
  return (
    <svg
      viewBox="0 0 100 130"
      className={`inline-block ${heightClass} w-auto align-baseline`}
      style={{ transform: "translateY(2%)" }}
      aria-hidden="true"
    >
      <path
        d="M 50 122
           C 38 95, 18 68, 10 14
           C 10 4, 24 3, 33 16
           L 50 52 L 67 16
           C 76 3, 90 4, 90 14
           C 82 68, 62 95, 50 122 Z"
        fill="#F2B705"
      />
    </svg>
  );
}

export default function Wordmark({
  className = "text-3xl sm:text-4xl",
  tagline = false,
}: {
  className?: string;
  tagline?: boolean;
}) {
  return (
    <span className="inline-flex flex-col">
      <span
        className={`font-podium font-bold uppercase tracking-wider leading-none inline-flex items-baseline text-white ${className}`}
      >
        Sw
        <CustomA heightClass="h-[0.72em]" />
        pBros
      </span>
      {tagline && (
        <span className="text-amber text-[10px] tracking-[0.3em] uppercase font-inter mt-1">
          Trade &amp; Play
        </span>
      )}
    </span>
  );
}
