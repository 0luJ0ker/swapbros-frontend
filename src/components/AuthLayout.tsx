import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { PixelSprite, DISC, CONTROLLER_A, CONTROLLER_B } from "./PixelSprite";
import Logo from "./Logo";

export default function AuthLayout({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-[calc(100vh-73px)] grid grid-cols-1 md:grid-cols-2">
      {/* ---------- BRAND PANEL ---------- */}
      <div className="relative hidden md:flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#181D22] via-ink to-[#151A1E] p-12 lg:p-16 border-r border-white/10">
        <div className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-amber/15 blur-[120px]" />
        <div className="absolute bottom-[-160px] right-[-100px] w-[380px] h-[380px] rounded-full bg-violet/15 blur-[120px]" />

        <PixelSprite
          map={DISC}
          color="#F2B705"
          pixelSize={22}
          className="absolute top-1/2 -translate-y-1/2 right-[8%] opacity-70"
          style={{ animation: "drift 8s ease-in-out infinite", filter: "drop-shadow(0 0 26px #F2B705aa)" }}
        />
        <PixelSprite
          map={CONTROLLER_A}
          color="#8B7FD1"
          pixelSize={11}
          className="absolute top-[16%] left-[10%] opacity-55"
          style={{ animation: "drift 6s ease-in-out infinite" }}
        />
        <PixelSprite
          map={CONTROLLER_B}
          color="#3FA79A"
          pixelSize={10}
          className="absolute bottom-[14%] left-[14%] opacity-50"
          style={{ animation: "drift 7s ease-in-out infinite reverse" }}
        />

        <Link to="/" className="relative z-10 flex items-center gap-2 w-fit">
          <Logo size={26} />
          <span className="font-podium text-white uppercase text-3xl tracking-wider">SwapBros</span>
        </Link>

        <div className="relative z-10 max-w-sm">
          <h2 className="font-podium text-white uppercase text-3xl lg:text-4xl leading-[0.95]">
            No cash. No dust.
            <br />
            Just discs, swapped.
          </h2>
          <p className="text-white/60 font-inter text-sm mt-4 leading-relaxed">
            Join a community of traders keeping their shelves fresh — one hub-inspected swap at a
            time.
          </p>

          <div className="flex gap-8 mt-8">
            <div>
              <div className="font-inter text-white text-2xl font-bold">48K+</div>
              <div className="text-white/50 text-[10px] tracking-widest uppercase font-inter mt-0.5">
                Discs Swapped
              </div>
            </div>
            <div>
              <div className="font-inter text-white text-2xl font-bold">12.3K</div>
              <div className="text-white/50 text-[10px] tracking-widest uppercase font-inter mt-0.5">
                Active Traders
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- FORM PANEL ---------- */}
      <div className="flex items-center justify-center px-6 py-14 sm:py-20">
        <div className="w-full max-w-sm">
          <Link to="/" className="flex items-center gap-2 md:hidden mb-10 w-fit">
            <Logo size={22} />
            <span className="font-podium text-white uppercase text-2xl tracking-wider">SwapBros</span>
          </Link>

          <span className="text-amber text-xs tracking-[0.24em] uppercase font-inter">{eyebrow}</span>
          <h1 className="font-podium text-white uppercase text-3xl leading-[0.95] mt-2">{title}</h1>
          <p className="text-white/50 font-inter text-sm mt-3">{subtitle}</p>

          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
