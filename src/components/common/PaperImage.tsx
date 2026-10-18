"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";

import { PencilScribble } from "@/components/chat/PencilScribble";
import { cn } from "@/lib/utils";

type PaperImageProps = Omit<ImageProps, "onLoad" | "onError" | "alt"> & {
  alt: string;
  /** classes for the box around the image (size, aspect ratio, background...) */
  wrapperClassName?: string;
};

/**
 * next/image with a loading state that fits the paper theme, so a slow
 * screenshot never leaves a blank hole. Until the picture arrives, the box
 * shows grid paper with a faint light sweep and a pencil scribbling "developing
 * the print…". When the image is ready, the placeholder fades away and the
 * picture fades in underneath.
 *
 * Images that were already cached before React hydrated are detected when
 * the element attaches, so they don't get stuck behind the placeholder.
 */
export function PaperImage({
  wrapperClassName,
  className,
  alt,
  ...imageProps
}: PaperImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={cn("relative overflow-hidden", wrapperClassName)}>
      <Image
        {...imageProps}
        alt={alt}
        // an image already cached before hydration never fires onLoad, so check on attach
        ref={(img) => {
          if (img?.complete && img.naturalWidth > 0) setLoaded(true);
        }}
        onLoad={() => setLoaded(true)}
        // a broken file shouldn't spin forever: drop the placeholder and show the alt text
        onError={() => setLoaded(true)}
        className={cn(
          "transition-opacity duration-500 ease-out",
          loaded ? "opacity-100" : "opacity-0",
          className,
        )}
      />

      <div
        aria-hidden={loaded}
        className={cn(
          "grid-paper img-shimmer absolute inset-0 flex flex-col items-center justify-center gap-2 bg-paper-2 transition-opacity duration-500 ease-out",
          loaded ? "pointer-events-none opacity-0" : "opacity-100",
        )}
      >
        {!loaded && (
          <>
            <PencilScribble label="loading the image…" />
            <span className="hand text-ink-faint">developing the print…</span>
          </>
        )}
      </div>
    </div>
  );
}
