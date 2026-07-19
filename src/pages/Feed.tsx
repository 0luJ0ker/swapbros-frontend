import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pin, Calendar, Clock } from "lucide-react";
import { PixelSprite, DISC, CONTROLLER_A, CONTROLLER_B } from "../components/PixelSprite";

type Tag = "New Release" | "Trending" | "Community" | "Event";

const TAG_STYLE: Record<Tag, string> = {
  "New Release": "text-amber border-amber",
  Trending: "text-coral border-coral",
  Community: "text-violet border-violet",
  Event: "text-teal border-teal",
};

type Article = {
  id: string;
  tag: Tag;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  accent: string;
};

const FEATURED: Article[] = [
  {
    id: "f1",
    tag: "Event",
    title: "Community Swap Meet — Chicago, August 9th",
    excerpt:
      "Bring your backlog and trade face-to-face. No shipping, no waiting on the hub — just a room full of traders and a folding table full of discs.",
    author: "SwapBros Team",
    date: "Jul 14",
    readTime: "3 min read",
    accent: "#F2B705",
  },
  {
    id: "f2",
    tag: "New Release",
    title: "The Next Big GTA Just Dropped — And Everyone Wants It",
    excerpt:
      "It's the most-listed 'wanted' game on the board this week by a wide margin. Here's what traders are offering to get their hands on a copy.",
    author: "Dana Reyes",
    date: "Jul 12",
    readTime: "5 min read",
    accent: "#E8637A",
  },
  {
    id: "f3",
    tag: "Trending",
    title: "The Most-Wanted Trade-Ins This Month",
    excerpt:
      "We pulled the numbers on what's actually moving through the hub right now — a few surprises, a few old favorites that refuse to go away.",
    author: "SwapBros Team",
    date: "Jul 9",
    readTime: "4 min read",
    accent: "#3FA79A",
  },
  {
    id: "f4",
    tag: "Community",
    title: "SwapBros Just Crossed 50,000 Swaps",
    excerpt:
      "Fifty thousand discs changed hands without a single dollar. Here's a look back at how the community got here — and what's next.",
    author: "SwapBros Team",
    date: "Jul 3",
    readTime: "6 min read",
    accent: "#8B7FD1",
  },
];

const ARTICLES: Article[] = [
  {
    id: "a1",
    tag: "Trending",
    title: "Why Racing Sims Are Suddenly Everywhere on the Board",
    excerpt: "Three separate racing titles cracked the top ten most-wanted list this week.",
    author: "Marcus Yu",
    date: "Jul 16",
    readTime: "3 min read",
    accent: "#3FA79A",
  },
  {
    id: "a2",
    tag: "Community",
    title: "Meet the Trader Who's Completed 200 Clean Swaps",
    excerpt:
      "A profile on one of the community's longest-standing Verified traders and how they built the reputation.",
    author: "Dana Reyes",
    date: "Jul 15",
    readTime: "5 min read",
    accent: "#8B7FD1",
  },
  {
    id: "a3",
    tag: "Event",
    title: "Portland Meetup Recap: 400 Discs, One Afternoon",
    excerpt: "Photos, favorite finds, and what traders are asking for at the next one.",
    author: "SwapBros Team",
    date: "Jul 13",
    readTime: "4 min read",
    accent: "#F2B705",
  },
  {
    id: "a4",
    tag: "New Release",
    title: "Every Big Console Release Coming This Fall",
    excerpt: "A running list of what's launching — and what's already showing up as 'wanted' on the board.",
    author: "Marcus Yu",
    date: "Jul 11",
    readTime: "6 min read",
    accent: "#F2B705",
  },
  {
    id: "a5",
    tag: "Trending",
    title: "Retro Corner: Why N64 Carts Are Having a Moment",
    excerpt: "Listings for original hardware discs and carts are up sharply this quarter.",
    author: "Dana Reyes",
    date: "Jul 10",
    readTime: "3 min read",
    accent: "#3FA79A",
  },
  {
    id: "a6",
    tag: "Community",
    title: "How the Hub Inspection Actually Works",
    excerpt: "A behind-the-scenes look at what happens to your disc between shipping labels.",
    author: "SwapBros Team",
    date: "Jul 8",
    readTime: "4 min read",
    accent: "#8B7FD1",
  },
  {
    id: "a7",
    tag: "Event",
    title: "Austin Swap Meet Announced for September",
    excerpt: "Mark the calendar — details on location and RSVP are up now.",
    author: "SwapBros Team",
    date: "Jul 6",
    readTime: "2 min read",
    accent: "#F2B705",
  },
  {
    id: "a8",
    tag: "Trending",
    title: "The Slow Death of the $70 Game Purchase",
    excerpt: "More traders are treating their shelf as a rotating library instead of a permanent collection.",
    author: "Marcus Yu",
    date: "Jul 4",
    readTime: "5 min read",
    accent: "#E8637A",
  },
];

function HeroSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % FEATURED.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (i: number) => setIndex((i + FEATURED.length) % FEATURED.length);

  return (
    <section className="relative h-[460px] lg:h-[560px] overflow-hidden border-b border-white/10">
      <div
        className="flex h-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {FEATURED.map((article) => (
          <div key={article.id} className="relative w-full h-full shrink-0 overflow-hidden">
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(circle at 75% 40%, ${article.accent}22, transparent 60%), linear-gradient(135deg, #181D22, #0B0E10 70%)`,
              }}
            />
            <PixelSprite
              map={DISC}
              color={article.accent}
              pixelSize={22}
              className="absolute top-1/2 -translate-y-1/2 right-[4%] sm:right-[10%] opacity-25 hidden sm:block"
              style={{ filter: `drop-shadow(0 0 24px ${article.accent}77)` }}
            />

            <div className="relative z-10 h-full flex flex-col justify-end px-6 sm:px-10 lg:px-16 pb-16 sm:pb-20 max-w-2xl">
              <span
                className={`inline-block w-fit font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border mb-4 ${TAG_STYLE[article.tag]}`}
              >
                {article.tag}
              </span>
              <h2 className="font-podium text-white uppercase text-[clamp(1.8rem,4.5vw,3.2rem)] leading-[0.95]">
                {article.title}
              </h2>
              <p className="text-white/60 font-inter text-sm sm:text-base leading-relaxed mt-4 max-w-xl">
                {article.excerpt}
              </p>
              <div className="flex items-center gap-4 mt-5 text-white/40 text-xs font-inter">
                <span>{article.author}</span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {article.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {article.readTime}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* arrows */}
      <button
        aria-label="Previous article"
        onClick={() => goTo(index - 1)}
        className="absolute z-20 left-3 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center border border-white/20 bg-ink/50 hover:bg-ink/80 backdrop-blur-sm text-white transition"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        aria-label="Next article"
        onClick={() => goTo(index + 1)}
        className="absolute z-20 right-3 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center border border-white/20 bg-ink/50 hover:bg-ink/80 backdrop-blur-sm text-white transition"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* dots */}
      <div className="absolute z-20 bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {FEATURED.map((article, i) => (
          <button
            key={article.id}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => goTo(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? "w-8 bg-amber" : "w-1.5 bg-white/30 hover:bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

function PinCard({ article, rotate }: { article: Article; rotate: string }) {
  return (
    <div
      className={`relative bg-surface border border-white/10 p-5 h-full ${rotate} hover:rotate-0 transition-transform duration-300`}
    >
      <Pin
        className="absolute -top-3 left-1/2 -translate-x-1/2 w-5 h-5 drop-shadow"
        style={{ color: article.accent }}
        fill={article.accent}
      />
      <span
        className={`inline-block font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border ${TAG_STYLE[article.tag]}`}
      >
        {article.tag}
      </span>
      <h3 className="font-inter font-semibold text-white text-[15px] leading-snug mt-3">
        {article.title}
      </h3>
      <p className="text-white/55 text-sm leading-relaxed mt-2">{article.excerpt}</p>
      <div className="flex items-center gap-3 mt-4 text-white/35 text-[11px] font-inter">
        <span>{article.author}</span>
        <span>·</span>
        <span>{article.date}</span>
        <span>·</span>
        <span>{article.readTime}</span>
      </div>
    </div>
  );
}

export default function Feed() {
  const rotations = ["rotate-[-1deg]", "rotate-[1deg]", "rotate-[-0.5deg]", "rotate-[0.5deg]"];

  return (
    <div className="relative bg-ink">
      <HeroSlider />

      {/* ---------- PIN BOARD ---------- */}
      <section className="relative overflow-hidden px-6 sm:px-10 lg:px-16 py-14">
        <div
          className="absolute inset-0 opacity-[0.4] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(rgba(242,239,233,0.05) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        />
        <PixelSprite
          map={CONTROLLER_B}
          color="#8B7FD1"
          pixelSize={26}
          className="absolute -left-14 top-10 opacity-[0.05] pointer-events-none hidden lg:block"
        />
        <PixelSprite
          map={CONTROLLER_A}
          color="#3FA79A"
          pixelSize={26}
          className="absolute -right-14 bottom-10 opacity-[0.05] pointer-events-none hidden lg:block"
        />

        <div className="relative z-10 max-w-6xl mx-auto">
          <span className="text-amber text-xs tracking-[0.24em] uppercase font-inter">The Feed</span>
          <h2 className="font-podium text-white uppercase text-2xl sm:text-3xl leading-[0.95] mt-2 mb-8">
            More From The Board
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-start">
            {ARTICLES.map((article, i) => (
              <PinCard key={article.id} article={article} rotate={rotations[i % rotations.length]} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
