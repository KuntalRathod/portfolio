"use client";

import { useEffect, useRef, useState } from "react";

import { BotIcon } from "@/components/svgs/Bot";
import SendIcon from "@/components/svgs/SendIcon";
import { Label, Paper, Stamp, Tape } from "@/components/paper";
import { PencilScribble } from "@/components/chat/PencilScribble";
import { chatConfig } from "@/config/Chat";
import { cn } from "@/lib/utils";

type Turn = { role: "user" | "assistant"; content: string };

export default function AskKuntal() {
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  /* the "/" keyboard shortcut (see KeyboardShortcuts) asks us to open */
  useEffect(() => {
    const openFromShortcut = () => {
      setOpen(true);
      // already open? the open-effect won't re-run, so focus directly too
      window.requestAnimationFrame(() => inputRef.current?.focus());
    };
    window.addEventListener("ask-kuntal:open", openFromShortcut);
    return () => window.removeEventListener("ask-kuntal:open", openFromShortcut);
  }, []);

  /* close on Escape, focus the input when it opens */
  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const launcher = launcherRef.current;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      // the panel is unmounting: hand focus back to the launcher instead of
      // dropping keyboard users onto <body>
      const a = document.activeElement;
      if (!a || a === document.body || a.closest('[role="dialog"]')) {
        launcher?.focus();
      }
    };
  }, [open]);

  /* stick to the bottom as tokens arrive */
  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [turns, open]);

  async function send(text: string) {
    const question = text.trim();
    if (!question || busy) return;

    const history: Turn[] = [...turns, { role: "user", content: question }];
    setTurns([...history, { role: "assistant", content: "" }]);
    setDraft("");
    setBusy(true);

    const write = (chunk: string) =>
      setTurns((prev) => {
        const next = [...prev];
        next[next.length - 1] = {
          role: "assistant",
          content: next[next.length - 1].content + chunk,
        };
        return next;
      });

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });

      if (!res.ok || !res.body) {
        const { error } = await res.json().catch(() => ({ error: "" }));
        write(error || "couldn't reach the desk. try again in a moment?");
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        write(decoder.decode(value, { stream: true }));
      }
    } catch {
      write("connection dropped mid-sentence. try again?");
    } finally {
      setBusy(false);
      inputRef.current?.focus();
    }
  }

  return (
    /* One anchored stack in the bottom-right corner: the photo stays put and
       the window opens above it. col-reverse keeps the button first in the DOM
       (so it's first in tab order) while drawing it at the bottom. */
    <div className="fixed right-2 bottom-4 z-40 flex flex-col-reverse items-end gap-2 sm:right-4 sm:bottom-6">
      {/* ----------------------------------------------------- launcher */}
      <button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        data-sound={open ? "fold" : "unfold"}
        aria-expanded={open}
        aria-label={open ? "close the chat" : `${chatConfig.launcherNote} — chat with Kuntal`}
        className="paper tilt block shrink-0 px-2 pt-2 pb-1.5"
        style={{ ["--tilt" as string]: "-2.5deg" }}
      >
        <Tape className="-top-3 left-1/2 w-14 -translate-x-1/2" rotate={5} />
        <BotIcon className="size-12 text-ink" />
        <span className="hand mt-1 block text-center text-[0.95rem] leading-none">
          {chatConfig.launcherNote}
        </span>
      </button>

      {/* -------------------------------------------------------- panel */}
      {open && (
        <Paper
          role="dialog"
          aria-label={chatConfig.name}
          className="flex h-[min(380px,60svh)] w-[min(20rem,calc(100vw-1.5rem))] flex-col"
        >
          <Tape className="-top-3 left-5 w-16" rotate={-5} />

          {/* header */}
          <header className="flex items-center gap-2 border-b border-ink/25 px-3 py-1.5">
            <Label className="text-ink">{chatConfig.name}</Label>
            <Stamp tone="blue" className="ml-auto scale-90">
              ai
            </Stamp>
            <button
              type="button"
              onClick={() => setOpen(false)}
              data-sound="fold"
              aria-label="close"
              className="-mr-1 px-1 font-mono text-sm text-ink-faint hover:text-red"
            >
              ✕
            </button>
          </header>

          {/* transcript */}
          <div
            ref={logRef}
            role="log"
            aria-live="polite"
            className="ruled-paper flex-1 space-y-2.5 overflow-y-auto px-3 py-2.5 text-[0.75rem] leading-[28px]"
          >
            <p className="text-ink-soft">{chatConfig.greeting}</p>

            {turns.length === 0 && (
              <ul className="flex flex-wrap gap-1.5 pt-1">
                {chatConfig.suggestions.map((s) => (
                  <li key={s}>
                    <button
                      type="button"
                      onClick={() => send(s)}
                      className="border border-rule bg-paper-2 px-2 py-1 text-left font-mono text-[0.66rem] leading-snug text-ink-soft hover:border-ink hover:text-ink"
                    >
                      {s}
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {turns.map((t, i) =>
              t.role === "user" ? (
                <p
                  key={i}
                  className="ml-auto w-fit max-w-[85%] border border-ink/40 bg-paper-manila px-2 py-1 text-right leading-relaxed text-ink"
                >
                  {t.content}
                </p>
              ) : busy && i === turns.length - 1 && !t.content ? (
                /* waiting on the first token: the pencil scribbles */
                <p key={i} className="max-w-[92%] pl-0.5 pt-1">
                  <PencilScribble />
                </p>
              ) : (
                <p
                  key={i}
                  className={cn(
                    "max-w-[92%] whitespace-pre-wrap text-ink-soft",
                    busy && i === turns.length - 1 && "caret",
                  )}
                >
                  {t.content}
                </p>
              ),
            )}
          </div>

          {/* composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(draft);
            }}
            className="flex items-center gap-2 border-t border-ink/25 px-3 py-1.5"
          >
            <input
              ref={inputRef}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              maxLength={chatConfig.maxCharsPerMessage}
              placeholder="ask about Kuntal…"
              aria-label="your question"
              className="min-w-0 flex-1 bg-transparent font-mono text-[0.74rem] text-ink outline-none placeholder:text-ink-faint"
            />
            <button
              type="submit"
              disabled={busy || !draft.trim()}
              aria-label="send"
              className="group relative shrink-0 overflow-hidden rounded-full p-1 text-ink-faint transition-colors hover:text-paper disabled:opacity-30 disabled:hover:text-ink-faint"
            >
              {/* same ink-sweep wipe as the other send buttons, scaled down to a chip */}
              <span
                aria-hidden
                className="absolute inset-0 scale-0 rounded-full bg-red transition-transform duration-200 ease-out group-hover:scale-100 group-disabled:!scale-0"
              />
              <SendIcon className="relative size-4" />
            </button>
          </form>
        </Paper>
      )}
    </div>
  );
}
