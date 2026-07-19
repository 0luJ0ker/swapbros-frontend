import { Repeat, Award, ArrowUpRight, Disc3 } from "lucide-react";
import { PixelSprite, DISC, CONTROLLER_A, CONTROLLER_B } from "../components/PixelSprite";

function BackgroundFallback() {
  // Stands in for a fullscreen looping video. Glowing controller and disc
  // silhouettes drift across a warm arcade-lit gradient instead of real footage.
  // To swap in a real clip later, replace this component's return with:
  //   <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover">
  //     <source src="YOUR_VIDEO_URL" type="video/mp4" />
  //   </video>
  return (
    <div className="absolute inset-0 overflow-hidden bg-gradient-to-br from-[#181D22] via-ink to-[#151A1E]">
      <div className="absolute -top-32 -right-20 w-[620px] h-[620px] rounded-full bg-amber/20 blur-[130px]" />
      <div className="absolute top-1/3 right-1/4 w-[380px] h-[380px] rounded-full bg-coral/15 blur-[110px]" />
      <div className="absolute bottom-[-220px] left-[-100px] w-[520px] h-[520px] rounded-full bg-violet/15 blur-[130px]" />
      <div className="absolute top-1/2 left-1/3 w-[300px] h-[300px] rounded-full bg-teal/10 blur-[100px]" />

      <PixelSprite
        map={DISC}
        color="#F2B705"
        pixelSize={26}
        className="absolute top-1/2 -translate-y-1/2 right-[2%] sm:right-[6%] lg:right-[10%] opacity-90"
        style={{ animation: "drift 8s ease-in-out infinite", filter: "drop-shadow(0 0 30px #F2B705aa)" }}
      />
      <PixelSprite
        map={CONTROLLER_A}
        color="#8B7FD1"
        pixelSize={16}
        className="absolute top-[12%] left-[6%] opacity-80"
        style={{ animation: "drift 6s ease-in-out infinite", filter: "drop-shadow(0 0 20px #8B7FD1aa)" }}
      />
      <PixelSprite
        map={DISC}
        color="#3FA79A"
        pixelSize={16}
        className="absolute bottom-[14%] left-[10%] opacity-80"
        style={{ animation: "drift 7s ease-in-out infinite reverse", filter: "drop-shadow(0 0 20px #3FA79Aaa)" }}
      />
      <PixelSprite
        map={CONTROLLER_B}
        color="#E8637A"
        pixelSize={14}
        className="absolute top-[18%] right-[26%] opacity-75 hidden md:block"
        style={{ animation: "drift 9s ease-in-out infinite", filter: "drop-shadow(0 0 20px #E8637Aaa)" }}
      />
      <PixelSprite
        map={DISC}
        color="#F2EFE9"
        pixelSize={12}
        className="absolute bottom-[10%] right-[8%] sm:right-[30%] lg:right-[38%] opacity-60"
        style={{ animation: "drift 10s ease-in-out infinite reverse", filter: "drop-shadow(0 0 18px #F2EFE988)" }}
      />
      <PixelSprite
        map={CONTROLLER_A}
        color="#3FA79A"
        pixelSize={12}
        className="absolute top-[58%] left-[38%] opacity-60 hidden lg:block"
        style={{ animation: "drift 11s ease-in-out infinite reverse", filter: "drop-shadow(0 0 18px #3FA79A99)" }}
      />

      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
    </div>
  );
}

export default function Home() {
  return (
    <section className="relative min-h-[85vh] w-full overflow-hidden flex items-center px-6 sm:px-10 lg:px-16 py-14">
      <BackgroundFallback />

      <div className="relative z-10 max-w-2xl">
        <div className="animate-fade-up flex items-center gap-2 mb-5 lg:mb-7 text-white/70 text-xs sm:text-sm font-inter tracking-[0.3em] uppercase">
          <Repeat className="w-4 h-4 text-white/70" />
          Peer-to-Peer Disc Trading
        </div>

        <h1 className="animate-fade-up-delay-1 font-podium text-white uppercase leading-[0.92] tracking-tight">
          <span className="block text-[clamp(2.4rem,6.5vw,5.5rem)]">Shelve it.</span>
          <span className="block text-[clamp(2.4rem,6.5vw,5.5rem)]">Ship it.</span>
          <span className="block text-[clamp(2.4rem,6.5vw,5.5rem)] text-amber">Swap it.</span>
        </h1>

        <p className="animate-fade-up-delay-2 mt-5 lg:mt-7 text-white/70 text-sm sm:text-base font-inter leading-relaxed max-w-md">
          List the games gathering dust. Match with someone who wants them.
          Ship a disc, get a disc back —{" "}
          <span className="text-white font-semibold">no cash, no fuss.</span>
        </p>

        <div className="animate-fade-up-delay-3 mt-6 lg:mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
          <a
            href="/browse"
            className="group inline-flex items-center gap-2 bg-black hover:bg-neutral-900 px-5 sm:px-7 py-3 sm:py-4 text-[11px] sm:text-xs tracking-widest uppercase font-inter text-white transition"
          >
            Start Swapping
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <div className="hidden sm:flex items-center gap-3">
            <Award className="w-8 h-8 text-white/50" />
            <div className="text-white/60 text-xs tracking-wider uppercase font-inter leading-tight">
              <div>Community</div>
              <div>Verified Traders</div>
            </div>
          </div>
        </div>

        <div className="animate-fade-up-delay-4 mt-6 sm:mt-8 lg:mt-10 flex flex-wrap gap-6 sm:gap-12 lg:gap-16">
          {[
            { value: "48K+", label: "Discs Swapped" },
            { value: "12.3K", label: "Active Traders" },
            { value: "3.9K+", label: "Titles Listed" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-inter text-white text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                {stat.value}
              </div>
              <div className="text-white/50 text-[9px] sm:text-xs tracking-widest uppercase font-inter mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Disc3 className="hidden lg:block absolute bottom-8 right-10 w-6 h-6 text-white/20 z-10" />
    </section>
  );
}
