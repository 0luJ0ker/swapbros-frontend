import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import type { Conversation } from "../lib/types";

const POLL_INTERVAL_MS = 10000;

/** Polls the conversation list and returns the total unread count, for the navbar badge. */
export function useUnreadCount() {
  const { user } = useAuth();
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    if (!user) {
      setUnread(0);
      return;
    }

    let cancelled = false;

    function poll() {
      api
        .get("/messages/conversations")
        .then((data: { conversations: Conversation[] }) => {
          if (cancelled) return;
          setUnread(data.conversations.reduce((sum, c) => sum + c.unread, 0));
        })
        .catch(() => {});
    }

    poll();
    const interval = setInterval(poll, POLL_INTERVAL_MS);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [user]);

  return unread;
}
