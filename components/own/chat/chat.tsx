"use client";

import { useEffect } from "react";
import "@n8n/chat/style.css";
import "./chat.css";
import { createChat } from "@n8n/chat";
import { pathN8nChat } from "./pathN8nChat";

export function N8nChat() {
  useEffect(() => {
    createChat({
      webhookUrl:
        "https://n8n.srv1159080.hstgr.cloud/webhook/30e9d518-c280-47d6-928b-517353b4663a/chat",
      target: "#n8n-chat",
      mode: "fullscreen",
      defaultLanguage: "en",
      chatInputKey: "chatInput",
      chatSessionKey: "sessionId",
      metadata: { source: "nextjs" },
      showWelcomeScreen: false,
      initialMessages: ["Привет! Я ассистент, чем помочь?"],
    });
    const root = document.querySelector("#n8n-chat") as HTMLElement | null;
      if (!root) return;
      pathN8nChat(root);

  }, []);

  return <div id="n8n-chat" />;
}