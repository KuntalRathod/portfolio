"use client";

import Image from "next/image";

import { HeroConfig } from "@/config/Hero";
import { cn } from "@/lib/utils";

type Social = (typeof HeroConfig.socialsData)[number];

interface SocialLinksProps {
  /** visual size of the icon buttons */
  size?: "sm" | "md";
  className?: string;
}

const SIZES = {
  sm: { btn: "size-8", icon: "[&_svg]:size-4" },
  md: { btn: "size-10", icon: "[&_svg]:size-5" },
} as const;

export default function SocialLinks({ size = "md", className }: SocialLinksProps) {
  const dims = SIZES[size];

  return (
    <ul className={cn("flex flex-wrap items-center gap-2.5", className)}>
      {HeroConfig.socialsData.map((s: Social) => {
        const isMail = s.url.startsWith("mailto:");

        return (
          <li key={s.name}>
            <a
              href={s.url}
              target={isMail ? undefined : "_blank"}
              rel={isMail ? undefined : "noreferrer"}
              aria-label={s.name === "Twitter" ? "X / Twitter" : s.name}
              className={cn(
                "group relative flex items-center justify-center border border-dashed border-red/70 bg-paper-card text-red shadow-[2px_2px_0_rgba(28,25,23,0.12)] transition-all hover:-translate-y-0.5 hover:bg-paper-2 hover:shadow-[3px_3px_0_rgba(28,25,23,0.18)] focus-visible:outline-2 focus-visible:outline-red",
                dims.btn,
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "flex items-center justify-center [&>div]:flex [&>div]:items-center [&>div]:justify-center",
                  dims.icon,
                )}
              >
                {s.icon}
              </span>
              <span className="sr-only">{s.emailDisplay ?? s.name}</span>

              {/* hover / focus preview card — centered on this link, pure CSS */}
              <div
                aria-hidden
                className="pointer-events-none absolute bottom-[calc(100%+0.9rem)] left-1/2 z-30 w-[168px] -translate-x-1/2 rotate-[-2deg] scale-95 opacity-0 transition-[opacity,transform] duration-150 ease-out group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100 bg-paper-card p-2 pb-3 shadow-[4px_5px_0_rgba(28,25,23,0.18)] ring-1 ring-ink/85"
              >
                <div className="relative aspect-[5/4] w-full overflow-hidden bg-paper-3">
                  {s.previewImage ? (
                    <Image
                      src={s.previewImage}
                      alt=""
                      fill
                      sizes="168px"
                      className="object-cover saturate-[0.9]"
                    />
                  ) : (
                    <span className="flex size-full items-center justify-center text-ink-faint [&_svg]:size-8">
                      {s.icon}
                    </span>
                  )}
                </div>
                <p className="hand mt-2 text-center text-[0.95rem] leading-none text-ink-soft">
                  {s.previewLabel ?? s.name.toLowerCase()}
                </p>
                {/* little tail, pointing down at the icon */}
                <span
                  aria-hidden
                  className="absolute -bottom-1.5 left-1/2 size-3 -translate-x-1/2 rotate-45 bg-paper-card ring-1 ring-ink/85"
                />
              </div>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
