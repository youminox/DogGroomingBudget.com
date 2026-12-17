"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { MessageCircle, X, Send, Sparkles, ArrowUpRight } from "lucide-react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface RecommendedArticle {
  slug: string;
  title: string;
  category: string;
  category_name?: string;
  url: string;
}

interface ChatMsg {
  id: string;
  role: "user" | "assistant";
  content: string;
  recommended?: RecommendedArticle[];
  suggestions?: string[];
}

const DEFAULT_WELCOME =
  "Hi! I am the DogGroomingBudget.com AI Advisor. Tell me your dog's breed, weight, coat type, and how often you visit a groomer—I will estimate your annual salon cost, DIY break-even timeline, and best Amazon clippers, dryers, or brushes.";

const DEFAULT_SUGGESTIONS = [
  "How much can I save grooming a Goldendoodle at home?",
  "Andis AGC2 vs Wahl KM10+ for matted coats",
  "Best high-velocity dryer under $100 for double coats",
];

function getVisitorId(): string {
  if (typeof window === "undefined") return "anon";
  const key = "dgb_visitor_id";
  let id = window.localStorage.getItem(key);
  if (!id) {
    id = `dgb_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`;
    window.localStorage.setItem(key, id);
  }
  return id;
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: "welcome",
      role: "assistant",
      content: DEFAULT_WELCOME,
      suggestions: DEFAULT_SUGGESTIONS,
    },
  ]);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ prompt?: string }>).detail;
      setOpen(true);
      if (detail?.prompt) {
        setInput(detail.prompt);
      }
    };
    window.addEventListener(OPEN_CHAT_EVENT, handler);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, handler);
  }, []);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  async function sendText(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMsg = {
      id: `u_${Date.now()}`,
      role: "user",
      content: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: getVisitorId(),
          session_id: sessionId,
          page_url: typeof window !== "undefined" ? window.location.href : "https://doggroomingbudget.com/",
          message: trimmed,
        }),
      });
      const data = await res.json();
      if (data?.session_id) setSessionId(data.session_id);
      setMessages((prev) => [
        ...prev,
        {
          id: `a_${Date.now()}`,
          role: "assistant",
          content:
            data?.reply ||
            "I could not reach the advisor right now. Try our interactive Dog Grooming Budget Calculator on the homepage!",
          recommended: Array.isArray(data?.recommended_articles)
            ? data.recommended_articles
            : [],
          suggestions: Array.isArray(data?.suggested_options)
            ? data.suggested_options
            : [],
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e_${Date.now()}`,
          role: "assistant",
          content:
            "Connection hiccup—please try again in a moment, or scroll to our interactive Dog Grooming Budget Calculator for instant breed numbers.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function trackClick(rec: RecommendedArticle) {
    try {
      fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "track_click",
          session_id: sessionId,
          visitor_id: getVisitorId(),
          article_slug: rec.slug,
          article_title: rec.title,
          category: rec.category,
          target_url: rec.url,
          page_url: window.location.href,
        }),
        keepalive: true,
      }).catch(() => {});
    } catch {
      // ignore analytics error
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    sendText(input);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open Dog Grooming Budget AI Advisor"
          className="group flex items-center gap-2.5 rounded-full bg-[#1a3d1a] pl-4 pr-5 py-3 text-sm font-semibold text-white shadow-[0_14px_34px_rgba(26,61,26,0.35)] hover:bg-[#2a5a2a] transition-all cursor-pointer"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#E86A10] text-white">
            <MessageCircle className="h-4 w-4" />
            <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#B6ECC0] ring-2 ring-[#1a3d1a]" />
          </span>
          <span className="hidden sm:inline">Grooming Budget AI</span>
        </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-label="DogGroomingBudget AI Advisor"
          className="flex h-[540px] max-h-[82vh] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-[#cfead2] bg-white shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between bg-[#1a3d1a] px-5 py-4 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E86A10] text-white">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-bold leading-tight">Grooming Budget AI</p>
                <p className="text-[11px] text-[#B6ECC0]">Salon vs. DIY Cost & Gear Advisor</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-full p-1.5 text-white/80 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-[#EFFDF0]/60 p-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                    m.role === "user"
                      ? "bg-[#1a3d1a] text-white rounded-br-sm"
                      : "bg-white text-[#111827] border border-[#cfead2] rounded-bl-sm shadow-xs"
                  }`}
                >
                  {m.content}
                </div>

                {m.recommended && m.recommended.length > 0 && (
                  <div className="mt-2 w-[88%] space-y-1.5">
                    {m.recommended.map((rec) => (
                      <a
                        key={rec.slug}
                        href={rec.url}
                        onClick={() => trackClick(rec)}
                        className="flex items-center justify-between gap-2 rounded-xl border border-[#cfead2] bg-white px-3 py-2 text-xs font-semibold text-[#1a3d1a] hover:border-[#E86A10] hover:bg-[#EFFDF0] transition-colors"
                      >
                        <span className="line-clamp-1">{rec.title}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#E86A10]" />
                      </a>
                    ))}
                  </div>
                )}

                {m.suggestions && m.suggestions.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {m.suggestions.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => sendText(s)}
                        className="rounded-full border border-[#1a3d1a]/20 bg-white px-3 py-1 text-left text-[11px] font-medium text-[#1a3d1a] hover:border-[#E86A10] hover:text-[#E86A10] transition-colors cursor-pointer"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="inline-flex items-center gap-1.5 rounded-2xl border border-[#cfead2] bg-white px-4 py-2.5 text-xs font-medium text-[#4b5563]">
                <span className="h-2 w-2 rounded-full bg-[#E86A10] animate-bounce" />
                <span>Calculating breed budget & gear options...</span>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-[#cfead2] bg-white p-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about breed costs, clippers, dryers..."
              className="flex-1 rounded-full border border-[#cfead2] bg-[#EFFDF0]/50 px-4 py-2 text-sm text-[#111827] placeholder:text-[#6b7280] focus:border-[#1a3d1a] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E86A10] text-white hover:bg-[#d45e0d] disabled:opacity-40 transition-colors cursor-pointer"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
