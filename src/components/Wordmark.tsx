export default function Wordmark({
  className = "text-3xl sm:text-4xl",
  tagline = false,
}: {
  className?: string;
  tagline?: boolean;
}) {
  return (
    <span className="inline-flex flex-col">
      <span className={`font-podium font-bold uppercase tracking-wider leading-none ${className}`}>
        <span className="text-white">Sw</span>
        <span className="text-amber">a</span>
        <span className="text-white">pBros</span>
      </span>
      {tagline && (
        <span className="text-amber text-[10px] tracking-[0.3em] uppercase font-inter mt-1">
          Trade &amp; Play
        </span>
      )}
    </span>
  );
}
