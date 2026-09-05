/**
 * Hand-drawn bot head — same pen as Arrow/Circled in components/paper.
 * Thin stroke, currentColor, corners deliberately not quite square so it
 * reads as a margin doodle rather than a product icon.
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
      {/* antenna */}
      <path d="M16 5.6v3.1" />
      <circle cx="16" cy="4" r="1.6" />
      {/* head — an open path, so the corners stay loose */}
      <path d="M8.6 9.1h14.9c1 0 1.7.7 1.7 1.6v10.6c0 .9-.8 1.7-1.8 1.6H8.6c-1 0-1.7-.7-1.7-1.6V10.6c0-.9.7-1.5 1.7-1.5Z" />
      {/* eyes — slightly different sizes, like they were drawn freehand */}
      <path d="M12.3 14v2.5" />
      <path d="M19.8 13.8v2.8" />
      {/* mouth */}
      <path d="M12.5 19.4c1.2.7 2.3 1 3.5 1s2.3-.3 3.5-1.1" />
      {/* ears */}
      <path d="M6.9 13.4H5.1" />
      <path d="M25.2 13.3h1.8" />
      {/* shoulders */}
      <path d="M9.4 28.4c1.3-2.1 3.8-3.4 6.7-3.4s5.4 1.3 6.7 3.4" />
      <path d="M13.6 23v2M18.6 22.9v2.1" />
    </svg>
  );
}
