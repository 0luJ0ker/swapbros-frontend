import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, BadgeCheck, Send, Loader2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { api } from "../lib/api";
import type { ThreadMessage, TrustTier } from "../lib/types";

function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

export default function Conversation() {
  const { userId } = useParams<{ userId: string }>();
  const { user, loading: authLoading } = useAuth();

  const [counterpart, setCounterpart] = useState<{ name: string; trustTier: TrustTier } | null>(null);
  const [messages, setMessages] = useState<ThreadMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!user || !userId) return;
    let cancelled = false;

    function load() {
      api
        .get(`/messages/${userId}`)
        .then((data) => {
          if (cancelled) return;
          setCounterpart(data.counterpart);
          setMessages(data.messages);
        })
        .catch((err) => !cancelled && setError(err instanceof Error ? err.message : "Couldn't load this conversation."))
        .finally(() => !cancelled && setLoading(false));
    }

    load();
    const interval = setInterval(load, 3000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [user, userId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  async function handleSend(e: FormEvent) {
    e.preventDefault();
    if (!draft.trim() || !userId) return;
    setSending(true);
    setError(null);
    try {
      const data = await api.post(`/messages/${userId}`, { body: draft.trim() });
      setMessages((prev) => [...prev, data.message]);
      setDraft("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Message didn't send. Try again.");
    } finally {
      setSending(false);
    }
  }

  if (authLoading) return null;
  if (!user) return <Navigate to="/sign-in" replace />;

  return (
    <div className="bg-ink px-6 sm:px-10 lg:px-16 py-10 max-w-3xl mx-auto min-h-[70vh] flex flex-col">
      <Link to="/messages" className="inline-flex items-center gap-1.5 text-white/50 hover:text-white text-xs font-inter uppercase tracking-widest transition mb-6 w-fit">
        <ArrowLeft className="w-3.5 h-3.5" />
        All Conversations
      </Link>

      <div className="flex items-center gap-2 mb-6 pb-6 border-b border-white/10">
        {loading ? (
          <div className="h-7 w-40 bg-surface/40 animate-pulse" />
        ) : (
          <>
            <h1 className="font-podium text-white uppercase text-2xl sm:text-3xl tracking-wide">
              {counterpart?.name}
            </h1>
            {counterpart?.trustTier === "VERIFIED_TRADER" && <BadgeCheck className="w-5 h-5 text-teal" />}
          </>
        )}
      </div>

      <div className="flex-1 flex flex-col gap-3 mb-6 overflow-y-auto max-h-[50vh] pr-1">
        {loading ? (
          <div className="flex flex-col gap-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className={`h-12 w-2/3 bg-surface/30 animate-pulse ${i % 2 ? "self-end" : ""}`} />
            ))}
          </div>
        ) : messages.length === 0 ? (
          <p className="text-white/40 text-sm font-inter text-center py-10">
            No messages yet — say hi.
          </p>
        ) : (
          messages.map((m) => (
            <div key={m.id} className={`flex ${m.fromMe ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[75%] px-4 py-2.5 text-sm font-inter leading-relaxed ${
                  m.fromMe ? "bg-amber text-[#171400]" : "bg-surface border border-white/10 text-white"
                }`}
              >
                {m.body}
                <div className={`text-[10px] font-mono mt-1.5 ${m.fromMe ? "text-[#171400]/60" : "text-white/35"}`}>
                  {formatTime(m.createdAt)}
                </div>
              </div>
            </div>
          ))
        )}
        <div ref={bottomRef} />
      </div>

      {error && <p className="text-coral text-xs font-inter mb-3">{error}</p>}

      <form onSubmit={handleSend} className="flex gap-3">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 bg-surface/60 border border-white/15 focus:border-amber outline-none px-4 py-3 text-sm font-inter text-white placeholder:text-white/35 transition"
        />
        <button
          type="submit"
          disabled={sending || !draft.trim()}
          className="inline-flex items-center gap-2 bg-black hover:bg-neutral-900 disabled:opacity-50 px-5 py-3 text-xs tracking-widest uppercase font-inter text-white transition"
        >
          {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        </button>
      </form>
    </div>
  );
}
