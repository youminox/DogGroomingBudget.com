"use client";

import { MessageCircle } from "lucide-react";
import { OPEN_CHAT_EVENT } from "@/lib/chat-constants";

export default function OpenChatButton({
  label = "Ask the Grooming Budget Advisor",
  className = "",
  prompt,
}: {
  label?: string;
  className?: string;
  prompt?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => {
        window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT, { detail: { prompt } }));
      }}
      className={
        className ||
        "inline-flex items-center gap-2 rounded-full bg-[#1a3d1a] px-5 py-3 text-sm font-semibold text-white hover:bg-[#2a5a2a] transition-colors cursor-pointer"
      }
    >
      <MessageCircle className="h-4 w-4 shrink-0" />
      <span>{label}</span>
    </button>
  );
}
