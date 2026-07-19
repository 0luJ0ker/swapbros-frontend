import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { BadgeCheck, MessageCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { api } from "../lib/api";
import type { Conversation } from "../lib/types";

function timeAgo(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export default function Messages() {
  const { user, loading: authLoading } = useAuth();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;

    function load() {
      api
        .get("/messages/conversations")
        .then((data) => !cancelled && setConversations(data.conversations))
        .finally(() => !cancelled && setLoading(false));
    }

    load();
    const interval = setInterval(load, 5000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [user]);

  if (authLoading) return null;
  if (!user) return <Navigate to="/sign-in" replace />;

  return (
    <div className="bg-ink px-6 sm:px-10 lg:px-16 py-16 lg:py-20 max-w-3xl mx-auto min-h-[60vh]">
      <span className="text-amber text-xs tracking-[0.24em] uppercase font-inter">Messages</span>
      <h1 className="font-podium text-white uppercase text-[clamp(2rem,4.5vw,3rem)] leading-[0.95] mt-2 mb-10">
        Your Conversations
      </h1>

      {loading ? (
        <div className="flex flex-col gap-px bg-white/10">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-20 bg-ink animate-pulse" />
          ))}
        </div>
      ) : conversations.length === 0 ? (
        <div className="text-center py-16 border border-white/10">
          <MessageCircle className="w-8 h-8 text-white/20 mx-auto mb-4" />
          <p className="text-white/40 text-sm font-inter">
            No conversations yet. Message a trader from Browse or your matches on your profile to
            start one.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-px bg-white/10">
          {conversations.map((c) => (
            <Link
              key={c.counterpartId}
              to={`/messages/${c.counterpartId}`}
              className="bg-ink hover:bg-surface/60 p-5 flex items-center justify-between gap-4 transition"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-inter font-semibold text-white text-sm">{c.counterpartName}</span>
                  {c.counterpartTrustTier === "VERIFIED_TRADER" && (
                    <BadgeCheck className="w-3.5 h-3.5 text-teal" />
                  )}
                </div>
                <p className="text-white/50 text-sm mt-1 truncate max-w-md">
                  {c.lastMessageWasMine && <span className="text-white/30">You: </span>}
                  {c.lastMessage}
                </p>
              </div>
              <div className="flex flex-col items-end gap-2 shrink-0">
                <span className="font-mono text-[11px] text-white/35">{timeAgo(c.lastMessageAt)}</span>
                {c.unread > 0 && (
                  <span className="bg-amber text-[#171400] text-[11px] font-bold font-mono w-5 h-5 rounded-full flex items-center justify-center">
                    {c.unread}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
