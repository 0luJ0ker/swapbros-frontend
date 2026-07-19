import { useEffect, useState } from "react";
import { Search, SlidersHorizontal, MessageCircle, ArrowUpRight, Plus, BadgeCheck, X } from "lucide-react";
import { Link } from "react-router-dom";
import { PixelSprite, DISC, CONTROLLER_A, CONTROLLER_B } from "../components/PixelSprite";
import { useAuth } from "../context/AuthContext";
import { api } from "../lib/api";
import SwapModal from "../components/SwapModal";
import {
  GENERATION_LABEL,
  GENRE_LABEL,
  GENERATIONS_BY_PLATFORM,
  type ApiListing,
  type ConditionType,
  type GenerationType,
  type GenreType,
  type PlatformType,
} from "../lib/types";

/* ---------- Community mock data ----------
   The news feed and trader chat previews aren't backed by the API yet.
   Real listings below ARE live data. */

type NewsItem = { tag: "Update" | "Community" | "Event" | "Restock"; title: string; body: string; time: string };

const NEWS: NewsItem[] = [
  { tag: "Community", title: "Retro Bin now takes PS2 & GameCube discs", body: "The trade board just opened up to two more platforms.", time: "2h ago" },
  { tag: "Update", title: "Shipping labels now print right from the swap flow", body: "One less tab open — confirm a swap and your label's ready.", time: "1d ago" },
  { tag: "Event", title: "Chicago Swap Meet — August 9th", body: "Bring your backlog. Trade in person, no shipping required.", time: "3d ago" },
  { tag: "Restock", title: "500+ N64 carts added to the trade board this week", body: "Community members listed a fresh wave of retro titles.", time: "5d ago" },
];

type BoardPost = { handle: string; initials: string; color: string; message: string; time: string; replies: number };

const BOARD_POSTS: BoardPost[] = [
  { handle: "PixelTrader88", initials: "PT", color: "#F2B705", message: "Anyone got Elden Ring to swap for Baldur's Gate 3? Both mint condition.", time: "18m ago", replies: 4 },
  { handle: "N64Nate", initials: "NN", color: "#3FA79A", message: "Shipped 3 discs today — feeling productive. Trade board is moving fast this week.", time: "1h ago", replies: 2 },
  { handle: "DiscQueen", initials: "DQ", color: "#8B7FD1", message: "PSA: always double-bag your discs when shipping. Learned that one the hard way.", time: "3h ago", replies: 11 },
  { handle: "SwapMeetSteve", initials: "SS", color: "#E8637A", message: "Chicago meet on the 9th — who else is going? First time bringing my whole backlog.", time: "6h ago", replies: 7 },
  { handle: "ArcadeAmy", initials: "AA", color: "#F2B705", message: "Looking for anyone with old Dreamcast discs. Long shot but figured I'd ask.", time: "9h ago", replies: 1 },
];

const TAG_COLOR: Record<NewsItem["tag"], string> = {
  Update: "text-teal border-teal",
  Community: "text-violet border-violet",
  Event: "text-amber border-amber",
  Restock: "text-coral border-coral",
};

const CONDITION_LABEL: Record<ConditionType, string> = { MINT: "Mint", GOOD: "Good", FAIR: "Fair" };
const CONDITION_STYLE: Record<ConditionType, string> = {
  MINT: "text-teal border-teal",
  GOOD: "text-amber border-amber",
  FAIR: "text-coral border-coral",
};

const ALL_GENRES: GenreType[] = ["ACTION", "ADVENTURE", "RPG", "SPORTS", "RACING", "SHOOTER", "FIGHTING", "PUZZLE", "HORROR", "OTHER"];

/* ---------- Listing card ---------- */

function ListingCard({
  listing,
  accent,
  onSelect,
}: {
  listing: ApiListing;
  accent: string;
  onSelect: (listing: ApiListing) => void;
}) {
  const { user } = useAuth();
  return (
    <button
      onClick={() => onSelect(listing)}
      className="text-left border border-white/10 bg-surface/60 p-5 transition hover:border-[var(--accent)] w-full"
      style={{ ["--accent" as string]: `${accent}66` }}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-[11px] text-white/40 tracking-wider">{listing.code}</span>
        <span className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border ${CONDITION_STYLE[listing.condition]}`}>
          {CONDITION_LABEL[listing.condition]}
        </span>
      </div>
      <h3 className="font-inter font-semibold text-white text-lg leading-snug">{listing.title}</h3>
      <p className="text-white/40 text-[11px] font-mono uppercase mt-1">
        {GENERATION_LABEL[listing.generation]} · {GENRE_LABEL[listing.genre]}
      </p>
      <p className="text-white/50 text-sm mt-2">
        Wants: <span className="text-white/70">{listing.wants}</span>
      </p>
      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center gap-1.5">
          <p className="font-mono text-[11px] text-white/35">{listing.trader}</p>
          {listing.ownerTrustTier === "VERIFIED_TRADER" && (
            <span title="Verified trader — skips hub inspection">
              <BadgeCheck className="w-3.5 h-3.5 text-teal" />
            </span>
          )}
        </div>
        {user && user.id !== listing.ownerId && (
          <Link
            to={`/messages/${listing.ownerId}`}
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 text-[11px] font-inter text-white/40 hover:text-white transition"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            Message
          </Link>
        )}
      </div>
    </button>
  );
}

/* ---------- Platform section: fetches + renders real listings ---------- */

function PlatformSection({
  platform,
  label,
  controllerMap,
  accent,
  iconAccent,
  filters,
  onSelect,
}: {
  platform: PlatformType;
  label: string;
  controllerMap: string[];
  accent: string;
  iconAccent: string;
  filters: { q: string; generation: GenerationType | ""; genre: GenreType | "" };
  onSelect: (listing: ApiListing) => void;
}) {
  const { user } = useAuth();
  const [listings, setListings] = useState<ApiListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    const params = new URLSearchParams({ platform });
    if (filters.q) params.set("q", filters.q);
    if (filters.generation) params.set("generation", filters.generation);
    if (filters.genre) params.set("genre", filters.genre);

    api
      .get(`/listings?${params.toString()}`)
      .then((data) => setListings(data.listings))
      .catch((err) => setError(err instanceof Error ? err.message : "Couldn't load listings."))
      .finally(() => setLoading(false));
  }, [platform, filters.q, filters.generation, filters.genre]);

  return (
    <section className="relative overflow-hidden px-6 sm:px-10 lg:px-16 py-14 border-b border-white/10">
      <PixelSprite
        map={controllerMap}
        color={accent}
        pixelSize={34}
        className="absolute -right-16 top-1/2 -translate-y-1/2 opacity-[0.06] pointer-events-none hidden md:block"
      />
      <div className="relative z-10 flex items-center justify-between gap-4 mb-8 flex-wrap">
        <div className="flex items-center gap-4">
          <PixelSprite map={controllerMap} color={iconAccent} pixelSize={5} />
          <div>
            <h2 className="font-podium text-white uppercase text-2xl sm:text-3xl tracking-wide">{label}</h2>
            <p className="text-white/50 text-xs font-inter mt-0.5">
              {loading ? "Loading..." : `${listings.length} discs listed right now`}
            </p>
          </div>
        </div>

        <Link
          to={user ? "/profile" : "/sign-up"}
          className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 px-4 py-2 text-xs tracking-widest uppercase font-inter text-white/70 hover:text-white transition"
        >
          <Plus className="w-3.5 h-3.5" />
          {user ? "List a Disc" : "Sign In To List"}
        </Link>
      </div>

      {error && <p className="relative z-10 text-coral text-sm font-inter mb-4">{error}</p>}

      {loading ? (
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-36 border border-white/10 bg-surface/30 animate-pulse" />
          ))}
        </div>
      ) : listings.length === 0 ? (
        <p className="relative z-10 text-white/40 text-sm font-inter">
          Nothing matches those filters for {label} yet.
        </p>
      ) : (
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {listings.map((l) => (
            <ListingCard key={l.id} listing={l} accent={accent} onSelect={onSelect} />
          ))}
        </div>
      )}
    </section>
  );
}

export default function Browse() {
  const [inputValue, setInputValue] = useState("");
  const [q, setQ] = useState("");
  const [generation, setGeneration] = useState<GenerationType | "">("");
  const [genre, setGenre] = useState<GenreType | "">("");
  const [showFilters, setShowFilters] = useState(false);
  const [swapListing, setSwapListing] = useState<ApiListing | null>(null);

  // Debounce the search box so we're not firing a request on every keystroke
  useEffect(() => {
    const t = setTimeout(() => setQ(inputValue), 350);
    return () => clearTimeout(t);
  }, [inputValue]);

  const filters = { q, generation, genre };
  const activeFilterCount = (generation ? 1 : 0) + (genre ? 1 : 0);

  function clearFilters() {
    setGeneration("");
    setGenre("");
  }

  return (
    <div className="relative bg-ink">
      {swapListing && <SwapModal listing={swapListing} onClose={() => setSwapListing(null)} />}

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

        <span className="relative text-amber text-xs tracking-[0.24em] uppercase font-inter">Browse</span>
        <h1 className="relative font-podium text-white uppercase text-[clamp(2rem,5vw,3.5rem)] leading-[0.95] mt-2">
          Find your next trade
        </h1>
        <p className="relative text-white/60 font-inter text-sm sm:text-base max-w-lg mt-4">
          Every listing here is a real disc waiting on a new owner. Click any listing to propose a
          swap, or drop into the community board to see what's moving right now.
        </p>

        <div className="relative mt-8 flex flex-col sm:flex-row gap-3 max-w-2xl">
          <div className="flex-1 flex items-center gap-3 border border-white/15 bg-surface/60 px-4 py-3">
            <Search className="w-4 h-4 text-white/40 shrink-0" />
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Search titles..."
              className="bg-transparent outline-none text-sm font-inter text-white placeholder:text-white/35 w-full"
            />
          </div>
          <button
            onClick={() => setShowFilters((s) => !s)}
            className="flex items-center justify-center gap-2 border border-white/15 hover:border-white/30 px-5 py-3 text-xs tracking-widest uppercase font-inter text-white/70 hover:text-white transition relative"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filters
            {activeFilterCount > 0 && (
              <span className="bg-amber text-[#171400] text-[10px] font-bold font-mono w-4 h-4 rounded-full flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {showFilters && (
          <div className="relative mt-4 max-w-2xl border border-white/15 bg-surface/60 p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-end flex-wrap">
            <div>
              <label className="block text-[11px] font-inter tracking-wider uppercase text-white/50 mb-1.5">
                Console Generation
              </label>
              <select
                value={generation}
                onChange={(e) => setGeneration(e.target.value as GenerationType | "")}
                className="bg-ink border border-white/15 focus:border-amber outline-none px-3 py-2.5 text-sm font-inter text-white transition min-w-[180px]"
              >
                <option value="">Any generation</option>
                <optgroup label="Xbox">
                  {GENERATIONS_BY_PLATFORM.XBOX.map((g) => (
                    <option key={g} value={g}>{GENERATION_LABEL[g]}</option>
                  ))}
                </optgroup>
                <optgroup label="PlayStation">
                  {GENERATIONS_BY_PLATFORM.PLAYSTATION.map((g) => (
                    <option key={g} value={g}>{GENERATION_LABEL[g]}</option>
                  ))}
                </optgroup>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-inter tracking-wider uppercase text-white/50 mb-1.5">
                Genre
              </label>
              <select
                value={genre}
                onChange={(e) => setGenre(e.target.value as GenreType | "")}
                className="bg-ink border border-white/15 focus:border-amber outline-none px-3 py-2.5 text-sm font-inter text-white transition min-w-[160px]"
              >
                <option value="">Any genre</option>
                {ALL_GENRES.map((g) => (
                  <option key={g} value={g}>{GENRE_LABEL[g]}</option>
                ))}
              </select>
            </div>

            {activeFilterCount > 0 && (
              <button
                onClick={clearFilters}
                className="inline-flex items-center gap-1.5 text-xs font-inter text-white/50 hover:text-white transition"
              >
                <X className="w-3.5 h-3.5" />
                Clear filters
              </button>
            )}
          </div>
        )}
      </section>

      <PlatformSection
        platform="XBOX"
        label="Xbox"
        controllerMap={CONTROLLER_A}
        accent="#15803D"
        iconAccent="#22C55E"
        filters={filters}
        onSelect={setSwapListing}
      />
      <PlatformSection
        platform="PLAYSTATION"
        label="PlayStation"
        controllerMap={CONTROLLER_B}
        accent="#1D4ED8"
        iconAccent="#3B82F6"
        filters={filters}
        onSelect={setSwapListing}
      />

      {/* ---------- COMMUNITY SECTION ---------- */}
      <section id="community" className="px-6 sm:px-10 lg:px-16 py-14">
        <div className="flex items-center gap-4 mb-8">
          <PixelSprite map={DISC} color="#F2B705" pixelSize={5} />
          <div>
            <h2 className="font-podium text-white uppercase text-2xl sm:text-3xl tracking-wide">Community</h2>
            <p className="text-white/50 text-xs font-inter mt-0.5">News, updates, and what traders are saying</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-inter text-xs tracking-widest uppercase text-white/40">Latest Updates</h3>
              <a href="/feed" className="text-[11px] font-inter text-white/40 hover:text-white transition">
                Full Feed →
              </a>
            </div>
            <div className="flex flex-col gap-px bg-white/10">
              {NEWS.map((item) => (
                <div key={item.title} className="bg-ink p-5">
                  <span className={`inline-block font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border ${TAG_COLOR[item.tag]}`}>
                    {item.tag}
                  </span>
                  <h4 className="font-inter font-semibold text-white text-[15px] mt-2 leading-snug">{item.title}</h4>
                  <p className="text-white/50 text-sm mt-1">{item.body}</p>
                  <span className="font-mono text-[11px] text-white/35 mt-3 block">{item.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-inter text-xs tracking-widest uppercase text-white/40 mb-4">Trader Chat</h3>
            <div className="flex flex-col gap-px bg-white/10">
              {BOARD_POSTS.map((post) => (
                <div key={post.handle + post.time} className="bg-ink p-5 flex gap-3">
                  <div
                    className="w-9 h-9 shrink-0 rounded-full flex items-center justify-center font-mono text-[11px] font-semibold"
                    style={{ backgroundColor: `${post.color}22`, color: post.color, border: `1px solid ${post.color}55` }}
                  >
                    {post.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-inter font-semibold text-white text-sm">{post.handle}</span>
                      <span className="font-mono text-[11px] text-white/35">{post.time}</span>
                    </div>
                    <p className="text-white/60 text-sm mt-1 leading-relaxed">{post.message}</p>
                    <div className="flex items-center gap-1.5 mt-2 text-white/35 text-xs font-inter">
                      <MessageCircle className="w-3.5 h-3.5" />
                      {post.replies} {post.replies === 1 ? "reply" : "replies"}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <a
          href="#"
          className="inline-flex items-center gap-2 mt-8 text-xs tracking-widest uppercase font-inter text-white/60 hover:text-white border-b border-white/25 hover:border-white pb-1 transition"
        >
          View full board
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </section>
    </div>
  );
}
