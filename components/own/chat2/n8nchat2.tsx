"use client";

import { useState, useEffect, useRef } from "react";
import { v4 as uuid } from "uuid";
import './n8nchat.css';

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

export function N8nChat2() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    }, [messages, loading]);
  const [sessionId] = useState(() => `sess-${uuid()}`);

  async function sendMessage() {
    const text = input.trim();
    if (!text || loading) return;

    // кладём сообщение пользователя
    const userMsg: ChatMessage = {
      id: uuid(),
      role: "user",
      content: text,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/route", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId,
          chatInput: text,
        }),
      });

      const data = await res.json();

      if (res.ok && data.reply) {
        const botMsg: ChatMessage = {
          id: uuid(),
          role: "assistant",
          content: data.reply,
        };
        setMessages((prev) => [...prev, botMsg]);
      } else {
        const errMsg: ChatMessage = {
          id: uuid(),
          role: "assistant",
          content:
            data?.error ||
            "Ошибка сервера n8n. Попробуй ещё раз чуть позже.",
        };
        setMessages((prev) => [...prev, errMsg]);
      }
    } catch (e) {
      const errMsg: ChatMessage = {
        id: uuid(),
        role: "assistant",
        content: "Проблема с сетью. Проверь интернет.",
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setLoading(false);
    }
    

}

  return (
    <div className="flex flex-col max-w-md w-[90%] h-[350px] bg-white rounded-xl shadow-[0_20px_35px_rgba(226,110,229,0.35)] border border-gray-100 overflow-hidden">
      {/* Хедер */}
      <div className="flex  items-center gap-2 px-4 py-3 border-b border-gray-100">
        <div className="relative">
          <img
            src="https://app.banani.co/avatar3.jpeg"
            alt="Agent"
            className="h-10 w-10 rounded-full object-cover"
          />
          <span
            className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#22C55E] online-dot-blink"
          />
        </div>
        <div className="text-xs font-semibold text-gray-900">
          John AI Assistant
        </div>
      </div>


      <div ref={scrollRef} className="flex-1 px-3 py-3 overflow-y-auto space-y-2 text-sm bg-liner-to-br from-slate-50 to-white  chat-scroll">
        {messages.length === 0 && (
          <div className="text-[12px] text-gray-400 text-center mt-8">
            Ask me anything! I'm here to help you with your questions.
          </div>
        )}

        {messages.map((m) => (
          <div
            key={m.id}
            className={
              m.role === "user"
                ? " relative  ml-auto max-w-[80%] rounded-2xl  bg-gradient-to-br from-[#6e00f4] to-[#aa7ee4]  text-white px-3 py-2 shadow-[0_4px_12px_rgba(126,48,225,0.2)]"
                : "mr-auto max-w-[80%] rounded-2xl bg-gray-100 text-gray-900 px-3 py-2 chat-fade-in"
            }
          >
            {m.content}
          </div>
        ))}

        {loading && (
          <div className="mr-auto max-w-[60%] rounded-2xl bg-gray-100 text-gray-500 px-3 py-2 text-[11px]">
            Typing...
          </div>
        )}
      </div>

      {/* Инпут */}
      <form
        className="flex items-center gap-2 px-3 py-2 border-t border-gray-100 bg-white"
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage();
        }}
      >
        <input
          className="flex-1 text-sm rounded-full border border-gray-200 px-3 py-2 outline-none focus:border-purple-400"
          placeholder="Text message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="text-xs px-3 py-2 rounded-full bg-purple-500 text-white disabled:opacity-40"
        >
          Send
        </button>
      </form>
    </div>
  );
}