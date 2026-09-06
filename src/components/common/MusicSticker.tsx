"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { cn } from "@/lib/utils";

/** the four note stickers, cycled through so the loop never feels mechanical */
const NOTES = [
  "/assets/note-1.webp",
  "/assets/note-2.webp",
  "/assets/note-3.webp",
  "/assets/note-4.webp",
] as const;

const YT_VIDEO_ID = "joi0iB2NZXc";

type FloatingNote = {
  id: number;
  src: string;
  /** starting offset from the headphones' center, in px */
  x: number;
  /** how far + which direction it drifts as it rises */
  drift: number;
  rotate: number;
  scale: number;
  duration: number;
  delay: number;
};

let noteSeq = 0;

/* ------------------------------------------------------------------ */
/*  Minimal YouTube IFrame Player loader — one shared script/instance  */
/* ------------------------------------------------------------------ */

type YTPlayer = {
  playVideo: () => void;
  pauseVideo: () => void;
  setVolume: (v: number) => void;
  mute: () => void;
  unMute: () => void;
};

declare global {
  interface Window {
    YT?: {
      Player: new (
        el: HTMLElement | string,
        opts: Record<string, unknown>,
      ) => YTPlayer;
      PlayerState: { PLAYING: number };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<void> | null = null;

function loadYouTubeApi(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.YT?.Player) return Promise.resolve();
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      resolve();
    };
    if (!document.querySelector("script[src*='youtube.com/iframe_api']")) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(tag);
    }
  });

  return ytApiPromise;
}

export default function MusicSticker({ className }: { className?: string }) {
  const [hovering, setHovering] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [audioReady, setAudioReady] = useState(false);
  const [notes, setNotes] = useState<FloatingNote[]>([]);

  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const spawnTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoveringRef = useRef(false);

  /* ------------------------------------------------------------ audio */

  const ensurePlayer = useCallback(async () => {
    if (playerRef.current || !hostRef.current) return playerRef.current;
    await loadYouTubeApi();
    if (!window.YT || !hostRef.current) return null;

    return new Promise<YTPlayer | null>((resolve) => {
      const player = new window.YT!.Player(hostRef.current!, {
        videoId: YT_VIDEO_ID,
        width: "1",
        height: "1",
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          loop: 1,
          playlist: YT_VIDEO_ID,
        },
        events: {
          onReady: () => {
            playerRef.current = player;
            player.setVolume(45);
            resolve(player);
          },
        },
      });
    });
  }, []);

  const startMusic = useCallback(async () => {
    const player = playerRef.current ?? (await ensurePlayer());
    if (!player) return;
    setAudioReady(true);
    player.unMute();
    player.playVideo();
  }, [ensurePlayer]);

  const stopMusic = useCallback(() => {
    playerRef.current?.pauseVideo();
  }, []);

  /* ------------------------------------------------------ note spawner */

  const spawnNote = useCallback(() => {
    if (!hoveringRef.current) return;

    const id = noteSeq++;
    const src = NOTES[id % NOTES.length];
    const note: FloatingNote = {
      id,
      src,
      x: Math.round((Math.random() - 0.5) * 46),
      drift: Math.round((Math.random() - 0.5) * 70),
      rotate: Math.round((Math.random() - 0.5) * 50),
      scale: 0.75 + Math.random() * 0.4,
      duration: 1.9 + Math.random() * 1.1,
      delay: Math.random() * 0.15,
    };

    setNotes((prev) => [...prev.slice(-7), note]);

    // clean this note up once its animation has definitely finished
    setTimeout(() => {
      setNotes((prev) => prev.filter((n) => n.id !== id));
    }, (note.duration + note.delay) * 1000 + 150);

    spawnTimer.current = setTimeout(spawnNote, 420 + Math.random() * 380);
  }, []);

  const handleEnter = useCallback(() => {
    setHovering(true);
    hoveringRef.current = true;
    void startMusic();
    if (spawnTimer.current) clearTimeout(spawnTimer.current);
    spawnTimer.current = setTimeout(spawnNote, 120);
  }, [spawnNote, startMusic]);

  const handleLeave = useCallback(() => {
    setHovering(false);
    hoveringRef.current = false;
    stopMusic();
    if (spawnTimer.current) clearTimeout(spawnTimer.current);
    spawnTimer.current = null;
  }, [stopMusic]);

  /* touch devices: no hover, so tap toggles the whole interaction */
  const handleTap = useCallback(() => {
    if (dragging) return;
    if (hoveringRef.current) {
      handleLeave();
    } else {
      handleEnter();
    }
  }, [dragging, handleEnter, handleLeave]);

  useEffect(() => {
    return () => {
      if (spawnTimer.current) clearTimeout(spawnTimer.current);
    };
  }, []);

  /* ---------------------------------------------------------- dragging */

  const handleDragStart = useCallback(() => setDragging(true), []);
  const handleDragEnd = useCallback(() => setDragging(false), []);

  return (
    <div className={cn("relative flex justify-end", className)}>
      {/* hidden YouTube host — 1x1, visually invisible, audio only */}
      <div
        aria-hidden
        className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0"
      >
        <div ref={hostRef} />
      </div>

      <motion.div
        drag
        dragMomentum={false}
        dragElastic={0.12}
        dragConstraints={{ top: -140, bottom: 160, left: -200, right: 60 }}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onHoverStart={handleEnter}
        onHoverEnd={handleLeave}
        onTap={handleTap}
        whileHover={{ scale: 1.06, rotate: -4 }}
        whileDrag={{ scale: 1.1, rotate: 3, cursor: "grabbing" }}
        transition={{ type: "spring", stiffness: 320, damping: 18 }}
        className="group relative z-10 w-fit cursor-grab touch-none select-none"
        style={{ WebkitUserSelect: "none" }}
        aria-label="a small headphones sticker — hover to hear something"
        role="button"
      >
        {/* floating notes — rise straight out of the top of the headphones,
            kept clear of the tooltip which now lives off to the side */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-[58%] flex justify-center"
        >
          <AnimatePresence>
            {notes.map((n) => (
              <motion.span
                key={n.id}
                initial={{
                  opacity: 0,
                  x: n.x,
                  y: 6,
                  scale: n.scale * 0.6,
                  rotate: n.rotate * 0.3,
                }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  x: n.x + n.drift,
                  y: -74 - n.drift * 0.4,
                  scale: n.scale,
                  rotate: n.rotate,
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: n.duration,
                  delay: n.delay,
                  ease: [0.22, 0.61, 0.36, 1],
                  opacity: { duration: n.duration, times: [0, 0.18, 0.72, 1] },
                }}
                className="absolute"
              >
                <Image
                  src={n.src}
                  alt=""
                  width={24}
                  height={24}
                  className="size-6 object-contain drop-shadow-[1px_1px_0_rgba(28,25,23,0.12)]"
                />
              </motion.span>
            ))}
          </AnimatePresence>
        </div>

        {/* tooltip — off to the side (left), so it never overlaps the notes
            rising straight up, and stays clear of the right viewport edge
            since the sticker itself lives in the right-hand column */}
        <AnimatePresence>
          {hovering && !dragging && (
            <motion.div
              initial={{ opacity: 0, x: -6, y: 4 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, x: -4, y: 3 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="pointer-events-none absolute right-full top-1/2 z-20 mr-3 -translate-y-1/2 whitespace-nowrap rounded-full border border-ink/15 bg-ink px-3.5 py-1.5 font-hand text-[1.05rem] leading-none text-paper shadow-[2px_3px_0_rgba(28,25,23,0.2)]"
            >
              i run on music 🎵
              <span
                aria-hidden
                className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-ink"
              />
            </motion.div>
          )}
        </AnimatePresence>

        <Image
          src="/assets/sticker-headphones.webp"
          alt="headphones sticker, drag me"
          width={80}
          height={80}
          draggable={false}
          className="size-16 object-contain opacity-85 drop-shadow-[2px_2px_0_rgba(28,25,23,0.15)] transition-opacity group-hover:opacity-100 sm:size-20"
        />
      </motion.div>

      {/* sr-only status, mostly for the audio-enabled fallback affordance */}
      <span className="sr-only" role="status">
        {audioReady ? "music playing" : ""}
      </span>
    </div>
  );
}
