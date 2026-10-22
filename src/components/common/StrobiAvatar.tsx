"use client";

import { useEffect, useRef } from "react";
import { createAvatar, type AvatarController } from "@bible-strong/avatar-react";

import strobiDefinition from "@/config/strobi.avatar.json";
import { cn } from "@/lib/utils";

const Avatar = createAvatar(strobiDefinition);

/** how long each animation plays before advancing to the next one */
const STEP_MS = 7000;

/**
 * Play order: "listening" once as the intro, then every other animation
 * from the definition's authored order — "angry" excluded — and once the
 * list is exhausted the whole sequence (including "listening") starts over.
 */
const SEQUENCE = [
  "listening",
  ...strobiDefinition.animationOrder.filter(
    (key) => key !== "listening" && key !== "angry",
  ),
] as const;

export default function StrobiAvatar({
  className,
  size = 52,
  onMood,
}: {
  className?: string;
  size?: number;
  /** called with the mood's name whenever a new animation starts (and once on load) */
  onMood?: (mood: string) => void;
}) {
  const avatarRef = useRef<AvatarController>(null);
  const stepRef = useRef(0);
  // always call the latest callback without restarting the timer below
  const onMoodRef = useRef(onMood);
  useEffect(() => {
    onMoodRef.current = onMood;
  }, [onMood]);

  useEffect(() => {
    const advance = () => {
      const next = SEQUENCE[stepRef.current % SEQUENCE.length];
      avatarRef.current?.play(next);
      onMoodRef.current?.(next);
      stepRef.current += 1;
    };

    // "listening" is already playing via defaultAnimation, so just count it
    onMoodRef.current?.("listening");
    stepRef.current = 1;
    const interval = setInterval(advance, STEP_MS);
    return () => clearInterval(interval);
  }, []);

  return (
    <Avatar
      ref={avatarRef}
      defaultAnimation="listening"
      size={size}
      ariaLabel="Strobi, a small procedural avatar"
      className={cn("shrink-0 select-none", className)}
    />
  );
}
