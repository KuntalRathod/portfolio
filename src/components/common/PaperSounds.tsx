"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Volume2, VolumeX } from "lucide-react";

import {
  getServerSnapshot,
  getSnapshot,
  installClickSounds,
  play,
  setSoundEnabled,
  subscribe,
} from "@/lib/paperSound";

/** Mount once (layout). Renders nothing — just wires up data-sound clicks. */
export function PaperSounds() {
  useEffect(() => installClickSounds(), []);
  return null;
}

/** Small mute switch for the navbar. Preference is remembered per browser. */
export function SoundToggle() {
  const enabled = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <button
      type="button"
      aria-pressed={enabled}
      aria-label={enabled ? "mute paper sounds" : "turn on paper sounds"}
      title={enabled ? "paper sounds: on" : "paper sounds: off"}
      onClick={() => {
        setSoundEnabled(!enabled);
        // a little rustle as confirmation when turning on (this click is the
        // user gesture that lets the browser start audio)
        if (!enabled) play("rustle");
      }}
      className="flex size-7 items-center justify-center border border-ink/25 bg-paper-2 text-ink-soft transition-colors hover:text-ink"
    >
      {enabled ? (
        <Volume2 aria-hidden className="size-3.5" />
      ) : (
        <VolumeX aria-hidden className="size-3.5" />
      )}
    </button>
  );
}
