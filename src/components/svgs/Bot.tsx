/**
 * Hand-drawn chat-bot: the "head" is a speech bubble (tail and all) with a
 * small antenna on top, so the shape itself says both "bot" and "chat" at
 * once instead of being a generic robot head. Same pen as Arrow/Circled in
 * components/paper — thin stroke, currentColor, corners deliberately not
 * quite square so it reads as a margin doodle rather than a product icon.
 */
export function BotIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* antenna, with a little blip like it's actively listening */}
      <path d="M16.3 5.3v2.9" />
      <circle cx="16.3" cy="4" r="1.5" />
      <path d="M20.3 4.6c.9.5 1.5 1.3 1.7 2.3" className="opacity-70" />

      {/* head: a speech bubble, tail pointing down-left — an open path, so the
          corners stay loose and hand-drawn rather than geometrically exact */}
      <path d="M8.4 8.6h15.3c1.6 0 2.8 1.1 2.8 2.6v9.3c0 1.5-1.2 2.6-2.8 2.6h-9l-3.9 3.9c-.4.4-1 .1-1-.5v-3.4H8.4c-1.6 0-2.7-1.1-2.7-2.6v-9.3c0-1.5 1.1-2.6 2.7-2.6Z" />

      {/* eyes — slightly different sizes, like they were drawn freehand */}
      <path d="M12.6 13.4v2.6" />
      <path d="M20 13.2v2.9" />

      {/* mouth */}
      <path d="M12.8 18.5c1.2.7 2.3 1 3.5 1s2.3-.3 3.4-1.1" />
    </svg>
  );
}
