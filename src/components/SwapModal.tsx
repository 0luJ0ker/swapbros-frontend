import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { X, Loader2, ArrowRight, CheckCircle2, BadgeCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { api } from "../lib/api";
import { GENERATION_LABEL, GENRE_LABEL, type ApiListing } from "../lib/types";

function MiniListing({ listing }: { listing: ApiListing }) {
  return (
    <div className="border border-white/10 bg-ink p-4">
      <span className="font-mono text-[10px] text-white/40 tracking-wider">{listing.code}</span>
      <h4 className="font-inter font-semibold text-white text-base leading-snug mt-1">{listing.title}</h4>
      <p className="text-white/40 text-[11px] font-mono uppercase mt-1">
        {GENERATION_LABEL[listing.generation]} · {GENRE_LABEL[listing.genre]}
      </p>
    </div>
  );
}

export default function SwapModal({ listing, onClose }: { listing: ApiListing; onClose: () => void }) {
  const { user } = useAuth();
  const [myListings, setMyListings] = useState<ApiListing[] | null>(null);
  const [selectedId, setSelectedId] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!user) return;
    api.get("/listings/mine").then((data) => {
      const eligible: ApiListing[] = data.listings.filter((l: ApiListing) => l.platform === listing.platform);
      setMyListings(eligible);
      if (eligible.length > 0) setSelectedId(eligible[0].id);
    });
  }, [user, listing.platform]);

  async function handlePropose() {
    if (!selectedId) return;
    setSubmitting(true);
    setError(null);
    try {
      await api.post("/swaps", { targetListingId: listing.id, offerListingId: selectedId });
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't send that swap request.");
    } finally {
      setSubmitting(false);
    }
  }

  const offeredListing = myListings?.find((l) => l.id === selectedId) || null;

  return (
    <div className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-surface border border-white/15 max-w-lg w-full p-6 sm:p-8 max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <span className="text-amber text-xs tracking-[0.24em] uppercase font-inter">Propose a Swap</span>
          <button onClick={onClose} aria-label="Close">
            <X className="w-5 h-5 text-white/50 hover:text-white transition" />
          </button>
        </div>

        {sent ? (
          <div className="text-center py-8">
            <CheckCircle2 className="w-10 h-10 text-teal mx-auto mb-4" />
            <h3 className="font-podium text-white uppercase text-2xl">Request Sent</h3>
            <p className="text-white/50 text-sm font-inter mt-2">
              {listing.trader} will see this in their swap requests. You'll get a message here if they
              accept.
            </p>
            <button
              onClick={onClose}
              className="mt-6 inline-flex items-center gap-2 bg-black hover:bg-neutral-900 px-6 py-3 text-xs tracking-widest uppercase font-inter text-white transition"
            >
              Done
            </button>
          </div>
        ) : !user ? (
          <div className="text-center py-8">
            <p className="text-white/60 text-sm font-inter mb-5">Sign in to propose a swap for this listing.</p>
            <Link
              to="/sign-in"
              className="inline-flex items-center gap-2 bg-black hover:bg-neutral-900 px-6 py-3 text-xs tracking-widest uppercase font-inter text-white transition"
            >
              Sign In
            </Link>
          </div>
        ) : user.id === listing.ownerId ? (
          <p className="text-white/50 text-sm font-inter py-8 text-center">This is your own listing.</p>
        ) : (
          <>
            <h3 className="font-podium text-white uppercase text-2xl leading-tight mb-1">{listing.title}</h3>
            <div className="flex items-center gap-1.5 mb-6">
              <p className="font-mono text-[11px] text-white/40">{listing.trader}</p>
              {listing.ownerTrustTier === "VERIFIED_TRADER" && <BadgeCheck className="w-3.5 h-3.5 text-teal" />}
            </div>

            {myListings === null ? (
              <div className="h-24 flex items-center justify-center">
                <Loader2 className="w-5 h-5 text-white/30 animate-spin" />
              </div>
            ) : myListings.length === 0 ? (
              <div className="text-center py-6 border border-white/10">
                <p className="text-white/50 text-sm font-inter mb-4">
                  You don't have any {listing.platform === "XBOX" ? "Xbox" : "PlayStation"} listings to
                  offer yet.
                </p>
                <Link
                  to="/profile"
                  className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 px-5 py-2.5 text-xs tracking-widest uppercase font-inter text-white/70 hover:text-white transition"
                >
                  List a Disc First
                </Link>
              </div>
            ) : (
              <>
                <label className="block text-xs font-inter tracking-wider uppercase text-white/50 mb-2">
                  Offer one of your listings in return
                </label>
                <select
                  value={selectedId}
                  onChange={(e) => setSelectedId(e.target.value)}
                  className="w-full bg-ink border border-white/15 focus:border-amber outline-none px-3.5 py-2.5 text-sm font-inter text-white transition mb-5"
                >
                  {myListings.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.title} ({l.code})
                    </option>
                  ))}
                </select>

                {offeredListing && (
                  <div className="grid grid-cols-[1fr,auto,1fr] items-center gap-3 mb-6">
                    <MiniListing listing={offeredListing} />
                    <ArrowRight className="w-4 h-4 text-white/30" />
                    <MiniListing listing={listing} />
                  </div>
                )}

                {error && <p className="text-coral text-xs font-inter mb-4">{error}</p>}

                <button
                  onClick={handlePropose}
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 bg-black hover:bg-neutral-900 disabled:opacity-50 px-6 py-3.5 text-xs tracking-widest uppercase font-inter text-white transition"
                >
                  {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : "Propose Swap"}
                </button>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
