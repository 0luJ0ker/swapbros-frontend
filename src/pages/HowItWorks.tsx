import {
  PackageSearch,
  Users,
  Truck,
  ShieldCheck,
  PackageCheck,
  Crown,
  BadgeCheck,
  Award,
  ArrowUpRight,
} from "lucide-react";
import { PixelSprite, DISC, CONTROLLER_A } from "../components/PixelSprite";

const STEPS = [
  {
    code: "SWP-01",
    icon: PackageSearch,
    title: "List Your Discs",
    body: "Snap a photo, add the title and condition, and tell us what you'd swap it for.",
  },
  {
    code: "SWP-02",
    icon: Users,
    title: "Get Matched",
    body: "We surface traders who have what you want — and want what you've got.",
  },
  {
    code: "SWP-03",
    icon: Truck,
    title: "Ship To The Hub",
    body: "Both sides mail their discs to a SwapBros hub instead of straight to each other. This is the only cost in a swap — you pay for delivery, nothing else.",
  },
  {
    code: "SWP-04",
    icon: ShieldCheck,
    title: "Inspected & Tested",
    body: "Every disc gets played and checked against its listed condition before it moves on — so nobody ends up with a scratched disc they didn't sign up for.",
  },
  {
    code: "SWP-05",
    icon: PackageCheck,
    title: "Delivered To Your Door",
    body: "Once a disc clears inspection, it's forwarded straight to its new owner. Log it on your shelf and you're set.",
  },
];

const BADGE_TIERS = [
  {
    icon: Award,
    name: "New Trader",
    range: "0–4 clean swaps",
    color: "#F2EFE9",
    desc: "Every trader starts here. Discs are inspected at the hub on every swap, same as everyone else.",
  },
  {
    icon: Award,
    name: "Trusted Trader",
    range: "5–14 clean swaps",
    color: "#F2B705",
    desc: "A track record of issue-free swaps. Still hub-inspected, but you'll start seeing your matches come through faster.",
  },
  {
    icon: BadgeCheck,
    name: "Verified Trader",
    range: "15+ clean swaps",
    color: "#3FA79A",
    desc: "The community trusts your listings. Verified traders skip hub inspection entirely — your discs ship straight to the other trader.",
  },
];

export default function HowItWorks() {
  return (
    <div className="relative bg-ink">
      {/* ---------- PAGE HEADER ---------- */}
      <section className="relative overflow-hidden border-b border-white/10 px-6 sm:px-10 lg:px-16 py-16 lg:py-20">
        <div className="absolute -top-20 right-0 w-[400px] h-[400px] rounded-full bg-amber/10 blur-[120px] pointer-events-none" />
        <PixelSprite
          map={DISC}
          color="#F2B705"
          pixelSize={10}
          className="absolute top-8 right-10 opacity-25 hidden lg:block"
          style={{ animation: "drift 9s ease-in-out infinite" }}
        />

        <span className="relative text-amber text-xs tracking-[0.24em] uppercase font-inter">
          How It Works
        </span>
        <h1 className="relative font-podium text-white uppercase text-[clamp(2rem,5vw,3.5rem)] leading-[0.95] mt-2">
          Five steps. No cash. No dust.
        </h1>
        <p className="relative text-white/60 font-inter text-sm sm:text-base max-w-lg mt-4">
          Every swap runs through SwapBros' hub, not straight between traders — that's how we keep
          discs honest. Here's exactly what happens from listing to doorstep.
        </p>
      </section>

      {/* ---------- STEPS ---------- */}
      <section className="px-6 sm:px-10 lg:px-16 py-14 border-b border-white/10">
        <div className="max-w-3xl mx-auto flex flex-col gap-px bg-white/10">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.code} className="bg-ink p-6 sm:p-7 flex gap-5 sm:gap-7">
                <div className="shrink-0 flex flex-col items-center">
                  <div className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-amber" />
                  </div>
                </div>
                <div>
                  <span className="font-mono text-[11px] text-white/35 tracking-wider">{step.code}</span>
                  <h3 className="font-podium text-white uppercase text-xl sm:text-2xl tracking-wide mt-1">
                    {step.title}
                  </h3>
                  <p className="text-white/60 font-inter text-sm sm:text-[15px] leading-relaxed mt-2 max-w-xl">
                    {step.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ---------- WHAT IT COSTS ---------- */}
      <section className="px-6 sm:px-10 lg:px-16 py-14 border-b border-white/10">
        <div className="max-w-3xl mx-auto">
          <span className="text-amber text-xs tracking-[0.24em] uppercase font-inter">What It Costs</span>
          <h2 className="font-podium text-white uppercase text-2xl sm:text-3xl leading-[0.95] mt-2">
            Swaps are free. Delivery isn't.
          </h2>
          <p className="text-white/60 font-inter text-sm sm:text-base max-w-xl mt-3">
            There's no fee to list, match, or complete a swap. The only thing you ever pay for is
            shipping your disc to the hub — SwapBros doesn't take a cut.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
            <div className="border border-white/10 bg-surface/60 p-6">
              <h3 className="font-podium text-white uppercase text-xl tracking-wide">Free</h3>
              <p className="text-white/50 text-sm font-inter mt-1">Every trader starts here.</p>
              <ul className="mt-5 flex flex-col gap-3 text-sm font-inter text-white/70">
                <li>2 swaps per month</li>
                <li>Pay delivery only — no swap fees</li>
                <li>Earn trust badges through clean swaps</li>
              </ul>
            </div>

            <div className="border border-amber/40 bg-surface/60 p-6 relative">
              <Crown className="w-5 h-5 text-amber absolute top-6 right-6" />
              <h3 className="font-podium text-white uppercase text-xl tracking-wide">Premium</h3>
              <p className="text-white/50 text-sm font-inter mt-1">For traders who don't want to wait for next month.</p>
              <ul className="mt-5 flex flex-col gap-3 text-sm font-inter text-white/70">
                <li>Unlimited swaps</li>
                <li>Pay delivery only — no swap fees</li>
                <li>Earn trust badges through clean swaps</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- TRUST & BADGES ---------- */}
      <section className="relative overflow-hidden px-6 sm:px-10 lg:px-16 py-14 border-b border-white/10">
        <PixelSprite
          map={CONTROLLER_A}
          color="#3FA79A"
          pixelSize={30}
          className="absolute -left-16 top-1/2 -translate-y-1/2 opacity-[0.05] pointer-events-none hidden md:block"
        />
        <div className="relative z-10 max-w-3xl mx-auto">
          <span className="text-amber text-xs tracking-[0.24em] uppercase font-inter">Trust &amp; Badges</span>
          <h2 className="font-podium text-white uppercase text-2xl sm:text-3xl leading-[0.95] mt-2">
            The more you swap clean, the less we check.
          </h2>
          <p className="text-white/60 font-inter text-sm sm:text-base max-w-xl mt-3">
            Both free and premium traders earn the same badges — it's based on your swap history,
            not your plan. Every issue-free swap moves you closer to Verified.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
            {BADGE_TIERS.map((tier) => {
              const Icon = tier.icon;
              return (
                <div key={tier.name} className="border border-white/10 bg-surface/60 p-6">
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${tier.color}1A`, border: `1px solid ${tier.color}55` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: tier.color }} />
                  </div>
                  <h3 className="font-inter font-semibold text-white text-base">{tier.name}</h3>
                  <p className="font-mono text-[11px] text-white/40 mt-1">{tier.range}</p>
                  <p className="text-white/60 text-sm font-inter leading-relaxed mt-3">{tier.desc}</p>
                </div>
              );
            })}
          </div>

          <p className="text-white/40 text-xs font-inter mt-6 max-w-xl">
            "Clean" means the disc showed up exactly as listed — no undisclosed scratches, no
            surprises. Enough of those in a row, and the community (and the hub) trusts you to skip
            the line.
          </p>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="px-6 sm:px-10 lg:px-16 py-16 text-center">
        <h2 className="font-podium text-white uppercase text-2xl sm:text-3xl">
          Ready to shelve something?
        </h2>
        <a
          href="/browse"
          className="inline-flex items-center gap-2 mt-6 bg-black hover:bg-neutral-900 px-6 py-3.5 text-xs tracking-widest uppercase font-inter text-white transition"
        >
          Browse Listings
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </section>
    </div>
  );
}
