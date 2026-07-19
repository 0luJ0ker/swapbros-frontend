import { useEffect, useState, type FormEvent } from "react";
import { Navigate, Link } from "react-router-dom";
import { Plus, Trash2, Loader2, BadgeCheck, Award, Crown, MapPin, MessageCircle, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { api } from "../lib/api";
import AddListingForm from "../components/AddListingForm";
import type { ApiListing, ConditionType, SwapRequestT } from "../lib/types";

const CONDITION_LABEL: Record<ConditionType, string> = { MINT: "Mint", GOOD: "Good", FAIR: "Fair" };
const CONDITION_STYLE: Record<ConditionType, string> = {
  MINT: "text-teal border-teal",
  GOOD: "text-amber border-amber",
  FAIR: "text-coral border-coral",
};

const TRUST_LABEL = {
  NEW_TRADER: "New Trader",
  TRUSTED_TRADER: "Trusted Trader",
  VERIFIED_TRADER: "Verified Trader",
} as const;

const inputClass =
  "w-full bg-surface/60 border border-white/15 focus:border-amber outline-none px-3.5 py-2.5 text-sm font-inter text-white placeholder:text-white/35 transition";

function AddressForm() {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({
    addressLine1: user?.addressLine1 || "",
    addressLine2: user?.addressLine2 || "",
    city: user?.city || "",
    state: user?.state || "",
    zip: user?.zip || "",
    country: user?.country || "US",
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSaved(false);
    setSaving(true);
    try {
      await updateProfile(form);
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't save your address.");
    } finally {
      setSaving(false);
    }
  }

  function set<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-lg">
      <input
        type="text"
        placeholder="Street address"
        value={form.addressLine1}
        onChange={(e) => set("addressLine1", e.target.value)}
        className={inputClass}
      />
      <input
        type="text"
        placeholder="Apt, suite, unit (optional)"
        value={form.addressLine2}
        onChange={(e) => set("addressLine2", e.target.value)}
        className={inputClass}
      />
      <div className="grid grid-cols-2 gap-3">
        <input
          type="text"
          placeholder="City"
          value={form.city}
          onChange={(e) => set("city", e.target.value)}
          className={inputClass}
        />
        <input
          type="text"
          placeholder="State / Province"
          value={form.state}
          onChange={(e) => set("state", e.target.value)}
          className={inputClass}
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <input
          type="text"
          placeholder="ZIP / Postal code"
          value={form.zip}
          onChange={(e) => set("zip", e.target.value)}
          className={inputClass}
        />
        <input
          type="text"
          placeholder="Country"
          value={form.country}
          onChange={(e) => set("country", e.target.value)}
          className={inputClass}
        />
      </div>

      {error && <p className="text-coral text-xs font-inter">{error}</p>}

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 bg-black hover:bg-neutral-900 disabled:opacity-50 px-5 py-2.5 text-xs tracking-widest uppercase font-inter text-white transition w-fit"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save Address"}
        </button>
        {saved && <span className="text-teal text-xs font-inter">Saved.</span>}
      </div>
      <p className="text-white/35 text-xs font-inter">
        Only used for shipping labels when a swap is confirmed — never shown publicly on your listings.
      </p>
    </form>
  );
}

function MyListings() {
  const [listings, setListings] = useState<ApiListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  function load() {
    setLoading(true);
    api
      .get("/listings/mine")
      .then((data) => setListings(data.listings))
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  async function handleDelete(id: string) {
    setDeletingId(id);
    try {
      await api.delete(`/listings/${id}`);
      setListings((prev) => prev.filter((l) => l.id !== id));
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <div>
          <h2 className="font-podium text-white uppercase text-2xl tracking-wide">Your Listings</h2>
          <p className="text-white/50 text-xs font-inter mt-0.5">
            {loading ? "Loading..." : `${listings.length} discs on the board`}
          </p>
        </div>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 px-4 py-2 text-xs tracking-widest uppercase font-inter text-white/70 hover:text-white transition"
          >
            <Plus className="w-3.5 h-3.5" />
            List a Disc
          </button>
        )}
      </div>

      {showForm && (
        <AddListingForm
          onCancel={() => setShowForm(false)}
          onCreated={() => {
            setShowForm(false);
            load();
          }}
        />
      )}

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="h-32 border border-white/10 bg-surface/30 animate-pulse" />
          ))}
        </div>
      ) : listings.length === 0 ? (
        <p className="text-white/40 text-sm font-inter">
          You haven't listed anything yet. Click "List a Disc" to put your first one on the board.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {listings.map((l) => (
            <div key={l.id} className="border border-white/10 bg-surface/60 p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[11px] text-white/40 tracking-wider">{l.code}</span>
                <div className="flex items-center gap-2">
                  <span className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border ${CONDITION_STYLE[l.condition]}`}>
                    {CONDITION_LABEL[l.condition]}
                  </span>
                  <button
                    onClick={() => handleDelete(l.id)}
                    disabled={deletingId === l.id}
                    aria-label="Delete listing"
                    className="text-white/30 hover:text-coral transition disabled:opacity-50"
                  >
                    {deletingId === l.id ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Trash2 className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
              <h3 className="font-inter font-semibold text-white text-base leading-snug">{l.title}</h3>
              <p className="text-white/40 text-[11px] font-mono uppercase mt-1">
                {l.platform} · {l.generation} · {l.genre}
              </p>
              <p className="text-white/50 text-sm mt-2">
                Wants: <span className="text-white/70">{l.wants}</span>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Matches() {
  const [matches, setMatches] = useState<ApiListing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/listings/matches")
      .then((data) => setMatches(data.matches))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return null;
  if (matches.length === 0) {
    return (
      <p className="text-white/40 text-sm font-inter">
        No overlaps yet — once you've got a listing up, we'll surface traders whose wants match what
        you have (or vice versa) right here.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {matches.map((l) => (
        <div key={l.id} className="border border-violet/30 bg-surface/60 p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-[11px] text-white/40 tracking-wider">{l.code}</span>
            <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border text-violet border-violet">
              Possible Match
            </span>
          </div>
          <h3 className="font-inter font-semibold text-white text-base leading-snug">{l.title}</h3>
          <p className="text-white/40 text-[11px] font-mono uppercase mt-1">
            {l.platform} · {l.generation} · {l.genre}
          </p>
          <p className="text-white/50 text-sm mt-2">
            Wants: <span className="text-white/70">{l.wants}</span>
          </p>
          <div className="flex items-center justify-between mt-3">
            <p className="font-mono text-[11px] text-white/35">{l.trader}</p>
            <Link
              to={`/messages/${l.ownerId}`}
              className="inline-flex items-center gap-1.5 text-[11px] font-inter text-violet hover:text-white transition"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Message
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}

function SwapRequestCard({
  swap,
  perspective,
  onRespond,
}: {
  swap: SwapRequestT;
  perspective: "incoming" | "outgoing";
  onRespond: (id: string, status: "ACCEPTED" | "DECLINED" | "CANCELLED") => void;
}) {
  const [busy, setBusy] = useState<"ACCEPTED" | "DECLINED" | "CANCELLED" | null>(null);

  async function respond(status: "ACCEPTED" | "DECLINED" | "CANCELLED") {
    setBusy(status);
    try {
      await onRespond(swap.id, status);
    } finally {
      setBusy(null);
    }
  }

  const STATUS_STYLE: Record<string, string> = {
    PENDING: "text-amber border-amber",
    ACCEPTED: "text-teal border-teal",
    DECLINED: "text-coral border-coral",
    CANCELLED: "text-white/40 border-white/30",
  };

  return (
    <div className="border border-white/10 bg-surface/60 p-5">
      <div className="flex items-center justify-between mb-4">
        <span className="text-white/50 text-xs font-inter">
          {perspective === "incoming" ? `${swap.offerListing.trader} wants to trade with you` : `You proposed a trade to ${swap.targetListing.trader}`}
        </span>
        <span className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border ${STATUS_STYLE[swap.status]}`}>
          {swap.status}
        </span>
      </div>

      <div className="grid grid-cols-[1fr,auto,1fr] items-center gap-3">
        <div>
          <p className="font-inter font-semibold text-white text-sm leading-snug">{swap.offerListing.title}</p>
          <p className="text-white/35 text-[11px] font-mono mt-0.5">{swap.offerListing.code}</p>
        </div>
        <ArrowRight className="w-4 h-4 text-white/30" />
        <div>
          <p className="font-inter font-semibold text-white text-sm leading-snug">{swap.targetListing.title}</p>
          <p className="text-white/35 text-[11px] font-mono mt-0.5">{swap.targetListing.code}</p>
        </div>
      </div>

      {swap.status === "PENDING" && (
        <div className="flex items-center gap-3 mt-4">
          {perspective === "incoming" ? (
            <>
              <button
                onClick={() => respond("ACCEPTED")}
                disabled={busy !== null}
                className="inline-flex items-center gap-1.5 bg-teal/15 border border-teal text-teal hover:bg-teal/25 disabled:opacity-50 px-4 py-2 text-xs tracking-widest uppercase font-inter transition"
              >
                {busy === "ACCEPTED" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : "Accept"}
              </button>
              <button
                onClick={() => respond("DECLINED")}
                disabled={busy !== null}
                className="inline-flex items-center gap-1.5 border border-white/20 text-white/60 hover:text-white hover:border-white/40 disabled:opacity-50 px-4 py-2 text-xs tracking-widest uppercase font-inter transition"
              >
                {busy === "DECLINED" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : "Decline"}
              </button>
            </>
          ) : (
            <button
              onClick={() => respond("CANCELLED")}
              disabled={busy !== null}
              className="inline-flex items-center gap-1.5 border border-white/20 text-white/60 hover:text-white hover:border-white/40 disabled:opacity-50 px-4 py-2 text-xs tracking-widest uppercase font-inter transition"
            >
              {busy === "CANCELLED" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : "Cancel Request"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function SwapRequests() {
  const [incoming, setIncoming] = useState<SwapRequestT[]>([]);
  const [outgoing, setOutgoing] = useState<SwapRequestT[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"incoming" | "outgoing">("incoming");

  function load() {
    api
      .get("/swaps/mine")
      .then((data) => {
        setIncoming(data.incoming);
        setOutgoing(data.outgoing);
      })
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  async function handleRespond(id: string, status: "ACCEPTED" | "DECLINED" | "CANCELLED") {
    await api.patch(`/swaps/${id}`, { status });
    load();
  }

  const pendingIncoming = incoming.filter((s) => s.status === "PENDING").length;
  const list = tab === "incoming" ? incoming : outgoing;

  return (
    <div>
      <h2 className="font-podium text-white uppercase text-2xl tracking-wide mb-5">Swap Requests</h2>

      <div className="flex items-center gap-1 mb-5">
        <button
          onClick={() => setTab("incoming")}
          className={`px-4 py-2 text-xs tracking-widest uppercase font-inter transition flex items-center gap-2 ${
            tab === "incoming" ? "bg-surface text-white" : "text-white/40 hover:text-white"
          }`}
        >
          Incoming
          {pendingIncoming > 0 && (
            <span className="bg-amber text-[#171400] text-[10px] font-bold font-mono w-4 h-4 rounded-full flex items-center justify-center">
              {pendingIncoming}
            </span>
          )}
        </button>
        <button
          onClick={() => setTab("outgoing")}
          className={`px-4 py-2 text-xs tracking-widest uppercase font-inter transition ${
            tab === "outgoing" ? "bg-surface text-white" : "text-white/40 hover:text-white"
          }`}
        >
          Outgoing
        </button>
      </div>

      {loading ? (
        <div className="h-24 bg-surface/30 animate-pulse" />
      ) : list.length === 0 ? (
        <p className="text-white/40 text-sm font-inter">
          {tab === "incoming" ? "No one's proposed a swap yet." : "You haven't proposed any swaps yet."}
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {list.map((s) => (
            <SwapRequestCard key={s.id} swap={s} perspective={tab} onRespond={handleRespond} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function Profile() {
  const { user, loading } = useAuth();

  if (loading) return null;
  if (!user) return <Navigate to="/sign-in" replace />;

  const TrustIcon = user.trustTier === "VERIFIED_TRADER" ? BadgeCheck : Award;

  return (
    <div className="bg-ink px-6 sm:px-10 lg:px-16 py-16 lg:py-20 max-w-5xl mx-auto">
      {/* ---------- ACCOUNT HEADER ---------- */}
      <div className="flex items-start justify-between flex-wrap gap-6 mb-14 pb-10 border-b border-white/10">
        <div>
          <span className="text-amber text-xs tracking-[0.24em] uppercase font-inter">Your Account</span>
          <h1 className="font-podium text-white uppercase text-[clamp(2rem,4.5vw,3rem)] leading-[0.95] mt-2">
            {user.name}
          </h1>
          <p className="text-white/50 font-inter text-sm mt-2">{user.email}</p>
        </div>

        <div className="flex flex-col gap-2 items-end">
          <div className="flex items-center gap-1.5 text-sm font-inter text-white/80">
            <TrustIcon className="w-4 h-4" style={{ color: user.trustTier === "VERIFIED_TRADER" ? "#3FA79A" : "#F2EFE9" }} />
            {TRUST_LABEL[user.trustTier]}
          </div>
          <div className="flex items-center gap-1.5 text-sm font-inter text-white/50">
            {user.plan === "PREMIUM" && <Crown className="w-3.5 h-3.5 text-amber" />}
            {user.plan === "PREMIUM" ? "Premium" : "Free"} plan
          </div>
        </div>
      </div>

      {/* ---------- ADDRESS ---------- */}
      <div className="mb-14 pb-10 border-b border-white/10">
        <div className="flex items-center gap-2 mb-5">
          <MapPin className="w-4 h-4 text-amber" />
          <h2 className="font-podium text-white uppercase text-2xl tracking-wide">Delivery Address</h2>
        </div>
        <AddressForm />
      </div>

      {/* ---------- YOUR LISTINGS ---------- */}
      <div className="mb-14 pb-10 border-b border-white/10">
        <MyListings />
      </div>

      {/* ---------- SWAP REQUESTS ---------- */}
      <div className="mb-14 pb-10 border-b border-white/10">
        <SwapRequests />
      </div>

      {/* ---------- MATCHES ---------- */}
      <div>
        <h2 className="font-podium text-white uppercase text-2xl tracking-wide mb-2">Traders Interested In Your Games</h2>
        <p className="text-white/50 text-xs font-inter mb-5">
          Based on what you've listed and what you're looking for.
        </p>
        <Matches />
      </div>
    </div>
  );
}
