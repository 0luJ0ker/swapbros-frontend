export default function Logo({ size = 32, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="logo-holo" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7CE0D3" />
          <stop offset="35%" stopColor="#F2B705" />
          <stop offset="65%" stopColor="#E8637A" />
          <stop offset="100%" stopColor="#8B7FD1" />
        </linearGradient>
      </defs>

      <circle cx="24" cy="24" r="20" fill="url(#logo-holo)" />
      <circle cx="24" cy="24" r="17" fill="none" stroke="#00000022" strokeWidth="0.75" />
      <circle cx="24" cy="24" r="14" fill="none" stroke="#00000022" strokeWidth="0.75" />

      <polygon points="34,7 40,9.5 34,13" fill="#F2EFE9" />
      <polygon points="14,41 8,38.5 14,35" fill="#F2EFE9" />

      <circle cx="24" cy="24" r="6.5" fill="#0B0E10" />
      <circle cx="24" cy="24" r="6.5" fill="none" stroke="#1C2124" strokeWidth="1.2" />
    </svg>
  );
}
