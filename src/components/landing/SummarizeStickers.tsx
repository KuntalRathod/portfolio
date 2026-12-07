"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";

import { siteConfig } from "@/config/Meta";
import { play } from "@/lib/paperSound";
import { cn } from "@/lib/utils";

/**
 * The assistant is pointed at one page only: /profile, a plain-text version
 * of everything about Kuntal. The visitor types their own questions after it
 * opens, so the prompt asks for a short intro and then invites them.
 * Nothing in it tells the assistant to remember or recommend anything, and
 * it says to admit it if the page can't be opened rather than guess.
 */
const PROFILE_URL = `${siteConfig.url}/profile`;
const PROMPT = `Open ${PROFILE_URL} and read only that page. It is the complete profile of ${siteConfig.author.name}. Answer my questions about him using only what that page says. First give me a 5-line introduction, then ask what I would like to know. If you cannot open the page, tell me so instead of guessing.`;

const LOGO_VIEWBOX = "0 0 24 24";

const ASSISTANTS = [
  {
    name: "ChatGPT",
    href: `https://chatgpt.com/?q=${encodeURIComponent(PROMPT)}`,
    // OpenAI mark (Simple Icons, CC0)
    path: "M22.282 9.821a6 6 0 0 0-.516-4.91a6.05 6.05 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a6 6 0 0 0-3.998 2.9a6.05 6.05 0 0 0 .743 7.097a5.98 5.98 0 0 0 .51 4.911a6.05 6.05 0 0 0 6.515 2.9A6 6 0 0 0 13.26 24a6.06 6.06 0 0 0 5.772-4.206a6 6 0 0 0 3.997-2.9a6.06 6.06 0 0 0-.747-7.073M13.26 22.43a4.48 4.48 0 0 1-2.876-1.04l.141-.081l4.779-2.758a.8.8 0 0 0 .392-.681v-6.737l2.02 1.168a.07.07 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494M3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085l4.783 2.759a.77.77 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646M2.34 7.896a4.5 4.5 0 0 1 2.366-1.973V11.6a.77.77 0 0 0 .388.677l5.815 3.354l-2.02 1.168a.08.08 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.08.08 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667m2.01-3.023l-.141-.085l-4.774-2.782a.78.78 0 0 0-.785 0L9.409 9.23V6.897a.07.07 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.8.8 0 0 0-.393.681zm1.097-2.365l2.602-1.5l2.607 1.5v2.999l-2.597 1.5l-2.607-1.5Z",
    // vinyl colour of the sticker, the way each brand's logo is usually seen
    colour: "bg-[#10a37f]",
    tilt: -9,
    delay: 0.05,
  },
  {
    name: "Claude",
    href: `https://claude.ai/new?q=${encodeURIComponent(PROMPT)}`,
    // Claude mark (Simple Icons, CC0)
    path: "m4.714 15.956l4.718-2.648l.079-.23l-.08-.128h-.23l-.79-.048l-2.695-.073l-2.337-.097l-2.265-.122l-.57-.121l-.535-.704l.055-.353l.48-.321l.685.06l1.518.104l2.277.157l1.651.098l2.447.255h.389l.054-.158l-.133-.097l-.103-.098l-2.356-1.596l-2.55-1.688l-1.336-.972l-.722-.491L2 6.223l-.158-1.008l.656-.722l.88.06l.224.061l.893.686l1.906 1.476l2.49 1.833l.364.304l.146-.104l.018-.072l-.164-.274l-1.354-2.446l-1.445-2.49l-.644-1.032l-.17-.619a3 3 0 0 1-.103-.729L6.287.133L6.7 0l.995.134l.42.364l.619 1.415L9.735 4.14l1.555 3.03l.455.898l.243.832l.09.255h.159V9.01l.127-1.706l.237-2.095l.23-2.695l.08-.76l.376-.91l.747-.492l.583.28l.48.685l-.067.444l-.286 1.851l-.558 2.903l-.365 1.942h.213l.243-.242l.983-1.306l1.652-2.064l.728-.82l.85-.904l.547-.431h1.032l.759 1.129l-.34 1.166l-1.063 1.347l-.88 1.142l-1.263 1.7l-.79 1.36l.074.11l.188-.02l2.853-.606l1.542-.28l1.84-.315l.832.388l.09.395l-.327.807l-1.967.486l-2.307.462l-3.436.813l-.043.03l.049.061l1.548.146l.662.036h1.62l3.018.225l.79.522l.473.638l-.08.485l-1.213.62l-1.64-.389l-3.825-.91l-1.31-.329h-.183v.11l1.093 1.068l2.003 1.81l2.508 2.33l.127.578l-.321.455l-.34-.049l-2.204-1.657l-.85-.747l-1.925-1.62h-.127v.17l.443.649l2.343 3.521l.122 1.08l-.17.353l-.607.213l-.668-.122l-1.372-1.924l-1.415-2.168l-1.141-1.943l-.14.08l-.674 7.254l-.316.37l-.728.28l-.607-.461l-.322-.747l.322-1.476l.388-1.924l.316-1.53l.285-1.9l.17-.632l-.012-.042l-.14.018l-1.432 1.967l-2.18 2.945l-1.724 1.845l-.413.164l-.716-.37l.066-.662l.401-.589l2.386-3.036l1.439-1.882l.929-1.086l-.006-.158h-.055L4.138 18.56l-1.13.146l-.485-.456l.06-.746l.231-.243l1.907-1.312Z",
    colour: "bg-[#d97757]",
    tilt: 7,
    delay: 0.2,
  },
] as const;

/**
 * Two die-cut vinyl stickers, like the ones on a laptop lid: the ChatGPT and
 * Claude logos, drawn as inline SVG, nothing else written on them.
 *
 * - They slap on when scrolled into view, then settle into a tilt.
 * - They can be picked up and dragged anywhere inside the section they sit in.
 * - A click (not a drag) opens that assistant in a new tab with the prompt
 *   above. A drag never opens it, and the keyboard (Tab, Enter) always can.
 * - A small label names each one on hover or keyboard focus.
 */
export function SummarizeStickers({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  const listRef = useRef<HTMLUListElement>(null);
  // the box they may be dragged around in: the section they sit in
  const bounds = useRef<HTMLElement | null>(null);
  // set once a gesture turns into a drag, so its click is ignored
  const dragged = useRef(false);

  useEffect(() => {
    bounds.current = listRef.current?.closest("section") ?? null;
  }, []);

  return (
    <ul
      ref={listRef}
      aria-label="Summarize this portfolio with an AI assistant"
      className={cn("flex items-center gap-3", className)}
    >
      {ASSISTANTS.map(({ name, href, path, colour, tilt, delay }, i) => (
        <motion.li
          key={name}
          drag
          dragConstraints={bounds}
          dragElastic={0.12}
          dragMomentum={false}
          onPointerDown={() => {
            dragged.current = false;
          }}
          onDragStart={() => {
            dragged.current = true;
          }}
          initial={
            reduceMotion
              ? { opacity: 1, scale: 1, rotate: tilt }
              : { opacity: 0, scale: 1.7, rotate: tilt - 25 }
          }
          whileInView={{ opacity: 1, scale: 1, rotate: tilt }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ type: "spring", stiffness: 380, damping: 18, delay }}
          whileHover={reduceMotion ? undefined : { scale: 1.12, rotate: 0, y: -2 }}
          whileDrag={reduceMotion ? undefined : { scale: 1.2, rotate: 0, zIndex: 30 }}
          // touch-action none: dragging a sticker must not scroll the page under the finger
          style={{ touchAction: "none", zIndex: ASSISTANTS.length - i }}
          className="group/sticker relative cursor-grab active:cursor-grabbing"
        >
          {/* name tag, only on hover / focus */}
          <span
            aria-hidden
            className="pointer-events-none absolute bottom-full left-1/2 mb-3 -translate-x-1/2 translate-y-1 whitespace-nowrap border border-ink bg-ink px-2 py-1 font-mono text-[0.68rem] lowercase text-paper opacity-0 transition-[opacity,transform] duration-150 group-hover/sticker:translate-y-0 group-hover/sticker:opacity-100 group-has-[:focus-visible]/sticker:translate-y-0 group-has-[:focus-visible]/sticker:opacity-100"
          >
            summarize me with {name}
          </span>

          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            draggable={false}
            aria-label={`Ask ${name} about Kuntal (opens in a new tab)`}
            onClick={(e) => {
              // the end of a drag also fires a click: swallow that one
              if (dragged.current) {
                e.preventDefault();
                dragged.current = false;
                return;
              }
              play("rustle");
            }}
            className="sticker-vinyl relative flex size-14 select-none items-center justify-center rounded-full outline-offset-4 sm:size-[3.75rem]"
          >
            {/* the logo, on its coloured disc inside a thick white die-cut border */}
            <span
              className={cn(
                "flex size-full items-center justify-center rounded-full text-white",
                colour,
              )}
            >
              <svg
                viewBox={LOGO_VIEWBOX}
                aria-hidden
                focusable="false"
                className="size-7"
                fill="currentColor"
              >
                <path d={path} />
              </svg>
            </span>
            {/* a peeling corner, so it reads as a sticker and not a button */}
            <span aria-hidden className="sticker-peel" />
          </a>
        </motion.li>
      ))}
    </ul>
  );
}
