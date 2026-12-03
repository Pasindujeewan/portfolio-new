"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bot, LoaderCircle, Send, Sparkles, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

type ChatTurn = {
  role: "user" | "model";
  text: string;
};

const welcomeMessage =
  "Hi! I'm Neo, Pasindu's AI buddy. Want to know more about him? Ask me about his projects, skills, or experience.";

async function requestNeo(message: string, history: ChatTurn[] = []) {
  if (process.env.NODE_ENV === "development") {
    console.info("[Neo] Calling portfolio chat API", {
      historyTurns: history.length,
      messageCharacters: message.length,
    });
  }

  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, history }),
  });
  const payload: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      typeof payload === "object" &&
      payload !== null &&
      "error" in payload &&
      typeof payload.error === "string"
        ? payload.error
        : "Neo could not respond right now. Please try again.";
    throw new Error(message);
  }

  if (
    typeof payload !== "object" ||
    payload === null ||
    !("reply" in payload) ||
    typeof payload.reply !== "string"
  ) {
    throw new Error("Neo returned an unexpected response. Please try again.");
  }

  return payload.reply;
}

export function NeoChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [showWelcomeTeaser, setShowWelcomeTeaser] = useState(true);
  const [messages, setMessages] = useState<ChatTurn[]>([]);
  const [draft, setDraft] = useState("");
  const [suggestedQuestion, setSuggestedQuestion] = useState("");
  const [suggestionError, setSuggestionError] = useState("");
  const [isSuggestionLoading, setIsSuggestionLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [typedWelcome, setTypedWelcome] = useState("");
  const suggestionRequested = useRef(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen || !window.matchMedia("(max-width: 1023px)").matches) return;

    const timeoutId = window.setTimeout(
      () => setShowWelcomeTeaser(false),
      6500,
    );
    return () => window.clearTimeout(timeoutId);
  }, [isOpen]);

  useEffect(() => {
    setTypedWelcome("");
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) {
      setTypedWelcome(welcomeMessage);
      return;
    }

    let characterIndex = 0;
    let typingInterval = 0;
    const startDelay = window.setTimeout(() => {
      typingInterval = window.setInterval(() => {
        characterIndex += 1;
        setTypedWelcome(welcomeMessage.slice(0, characterIndex));
        if (characterIndex >= welcomeMessage.length) {
          window.clearInterval(typingInterval);
        }
      }, 28);
    }, isOpen ? 220 : 700);

    return () => {
      window.clearTimeout(startDelay);
      if (typingInterval) window.clearInterval(typingInterval);
    };
  }, [isOpen]);

  const loadSuggestedQuestion = useCallback(() => {
    setIsSuggestionLoading(true);
    setSuggestionError("");
    void requestNeo(
      "Write one short, natural question that invites a visitor to ask about a specific fact from Pasindu's portfolio. Return only the question, with no introduction or quotation marks.",
    )
      .then(setSuggestedQuestion)
      .catch((requestError: unknown) => {
        setSuggestionError(
          requestError instanceof Error
            ? requestError.message
            : "Could not generate a suggested question.",
        );
      })
      .finally(() => setIsSuggestionLoading(false));
  }, []);

  useEffect(() => {
    if (!isOpen || suggestionRequested.current) return;
    suggestionRequested.current = true;
    loadSuggestedQuestion();
  }, [isOpen, loadSuggestedQuestion]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  function sendMessage(message: string) {
    const text = message.trim();
    if (!text || isLoading) return;

    const history = messages.slice(-8);
    setMessages((current) => [...current, { role: "user", text }]);
    setDraft("");
    setSuggestedQuestion("");
    setError("");
    setIsLoading(true);

    void requestNeo(text, history)
      .then((reply) => {
        setMessages((current) => [...current, { role: "model", text: reply }]);
      })
      .catch((requestError: unknown) => {
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Neo could not respond right now. Please try again.",
        );
      })
      .finally(() => setIsLoading(false));
  }

  return (
    <>
      <AnimatePresence>
        {!isOpen && showWelcomeTeaser ? (
          <motion.div
            key="neo-welcome"
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed bottom-[calc(10rem+4.5rem)] right-4 z-[69] w-[min(18rem,calc(100vw-2rem))] rounded-2xl rounded-br-md border border-slate-200/80 bg-white/95 px-4 py-3.5 text-sm leading-6 text-slate-700 shadow-xl shadow-slate-950/10 backdrop-blur-xl after:absolute after:-bottom-1.5 after:right-5 after:h-3 after:w-3 after:rotate-45 after:border-b after:border-r after:border-slate-200/80 after:bg-white after:content-[''] dark:border-white/10 dark:bg-[#111216]/95 dark:text-slate-200 dark:after:border-white/10 dark:after:bg-[#111216] lg:bottom-[5.5rem]"
          >
            <p>
              {typedWelcome}
              {typedWelcome.length < welcomeMessage.length ? (
                <span
                  aria-hidden="true"
                  className="ml-0.5 inline-block h-4 w-px animate-pulse bg-aqua align-middle"
                />
              ) : null}
            </p>
          </motion.div>
        ) : null}

        {isOpen ? (
          <motion.section
            id="neo-chat-window"
            role="region"
            aria-label="Chat with Neo"
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="glass fixed bottom-[calc(10rem+3.5rem)] right-4 z-[70] flex max-h-[calc(100dvh-14rem)] w-[min(23rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white/95 shadow-2xl shadow-slate-950/20 dark:border-white/10 dark:bg-[#111216]/95 lg:bottom-[5.5rem] lg:max-h-[calc(100dvh-8rem)]"
          >
            <header className="flex items-center justify-between gap-3 border-b border-slate-200/70 bg-gradient-to-r from-white/80 to-slate-50/70 px-4 py-3.5 dark:border-white/10 dark:from-white/[0.05] dark:to-white/[0.02]">
              <div className="flex min-w-0 items-center gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-aqua shadow-sm dark:bg-white dark:text-slate-950">
                  <Bot size={21} strokeWidth={1.8} />
                </span>
                <div className="min-w-0">
                  <h2 className="font-bold text-slate-950 dark:text-white">Neo</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Pasindu&apos;s portfolio assistant
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-950/5 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <X size={18} />
              </button>
            </header>

            <div className="min-h-36 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4 [scrollbar-width:thin]">
              <div className="mr-7 rounded-2xl rounded-tl-md bg-slate-100 px-3.5 py-3 text-sm leading-6 text-slate-700 dark:bg-white/[0.07] dark:text-slate-200">
                <p>
                  {typedWelcome}
                  {typedWelcome.length < welcomeMessage.length ? (
                    <span
                      aria-hidden="true"
                      className="ml-0.5 inline-block h-4 w-px animate-pulse bg-aqua align-middle"
                    />
                  ) : null}
                </p>
              </div>

              {suggestedQuestion ? (
                <div className="space-y-2 pl-1">
                  <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-aqua">
                    <Sparkles size={12} />
                    A question to get started
                  </p>
                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={() => sendMessage(suggestedQuestion)}
                    className="max-w-full rounded-xl border border-aqua/25 bg-aqua/[0.06] px-3 py-2 text-left text-sm leading-5 text-slate-700 transition hover:border-aqua/50 hover:bg-aqua/10 disabled:cursor-not-allowed disabled:opacity-50 dark:text-slate-200"
                  >
                    {suggestedQuestion}
                  </button>
                </div>
              ) : null}

              {isSuggestionLoading ? (
                <p className="flex items-center gap-2 pl-1 text-xs text-slate-500 dark:text-slate-400">
                  <LoaderCircle size={13} className="animate-spin" />
                  Thinking of a question for you...
                </p>
              ) : null}

              {suggestionError ? (
                <div className="space-y-1 pl-1 text-xs text-rose-600 dark:text-rose-400">
                  <p role="status">{suggestionError}</p>
                  <button
                    type="button"
                    onClick={loadSuggestedQuestion}
                    className="font-semibold underline underline-offset-2"
                  >
                    Try the suggestion again
                  </button>
                </div>
              ) : null}

              {messages.map((message, index) => (
                <div
                  key={`${message.role}-${index}`}
                  className={
                    message.role === "user"
                      ? "ml-8 rounded-2xl rounded-tr-md bg-slate-950 px-3.5 py-3 text-sm leading-6 text-white dark:bg-white dark:text-slate-950"
                      : "mr-7 rounded-2xl rounded-tl-md bg-slate-100 px-3.5 py-3 text-sm leading-6 text-slate-700 dark:bg-white/[0.07] dark:text-slate-200"
                  }
                >
                  <p className="whitespace-pre-wrap break-words">{message.text}</p>
                </div>
              ))}

              {isLoading ? (
                <div className="mr-7 flex items-center gap-2 rounded-2xl rounded-tl-md bg-slate-100 px-3.5 py-3 text-xs text-slate-500 dark:bg-white/[0.07] dark:text-slate-400">
                  <LoaderCircle size={14} className="animate-spin" />
                  Neo is thinking...
                </div>
              ) : null}
              {error ? (
                <p
                  role="alert"
                  className="rounded-xl border border-rose-500/20 bg-rose-500/[0.06] px-3 py-2 text-xs leading-5 text-rose-700 dark:text-rose-300"
                >
                  {error}
                </p>
              ) : null}
              <div ref={messagesEndRef} />
            </div>

            <div className="border-t border-slate-200/70 px-3.5 pb-3.5 pt-3 dark:border-white/10">
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  sendMessage(draft);
                }}
                className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-1.5 focus-within:border-aqua/50 focus-within:ring-4 focus-within:ring-aqua/10 dark:border-white/10 dark:bg-slate-950/60"
              >
                <input
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  maxLength={1500}
                  disabled={isLoading}
                  aria-label="Ask Neo about Pasindu"
                  placeholder="Ask Neo about Pasindu..."
                  className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 disabled:opacity-60 dark:text-white dark:placeholder:text-slate-500"
                />
                <button
                  type="submit"
                  disabled={isLoading || !draft.trim()}
                  aria-label="Send message"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
                >
                  {isLoading ? (
                    <LoaderCircle size={17} className="animate-spin" />
                  ) : (
                    <Send size={16} />
                  )}
                </button>
              </form>
              <p className="mt-2 text-center text-[10px] leading-4 text-slate-400 dark:text-slate-500">
                AI-generated answers. Please don&apos;t share private information.
              </p>
            </div>
          </motion.section>
        ) : null}
      </AnimatePresence>

      <button
        type="button"
        aria-label={isOpen ? "Close Neo chat" : "Chat with Neo"}
        aria-expanded={isOpen}
        aria-controls="neo-chat-window"
        onClick={() => setIsOpen((open) => !open)}
        className="fixed bottom-40 right-4 z-[70] inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-950 to-slate-800 text-white shadow-xl shadow-slate-950/25 transition duration-200 hover:-translate-y-1 hover:shadow-2xl dark:from-white dark:to-slate-200 dark:text-slate-950 lg:bottom-6"
      >
        {isOpen ? <X size={21} /> : <Bot size={23} strokeWidth={1.8} />}
        {!isOpen ? (
          <span className="absolute -right-1 -top-1 inline-flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-emerald-500 dark:border-slate-950">
            <span className="sr-only">Neo is ready to chat</span>
          </span>
        ) : null}
      </button>
    </>
  );
}
