"use client";

import "react-activity-calendar/tooltips.css";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

import { githubConfig } from "@/config/Github";
import { Annotation, Paper, SectionHeading, Stamp } from "@/components/paper";
import { PencilScribble } from "@/components/chat/PencilScribble";
import { RevealText } from "@/components/paper/RevealText";
import { StampReveal } from "@/components/paper/StampReveal";
import { OpenSourceSlip } from "@/components/landing/OpenSourceSlip";

const GitHubCalendar = dynamic(
  () => import("react-github-calendar").then((m) => ({ default: m.GitHubCalendar })),
  {
    ssr: false,
    loading: () => (
      <div className="flex items-center justify-center gap-2 py-10">
        <PencilScribble label={githubConfig.loadingState.title} />
      </div>
    ),
  },
);

const calendarPlaceholder = (
  <div className="flex items-center justify-center gap-2 py-10">
    <PencilScribble label={githubConfig.loadingState.title} />
  </div>
);

/** paper-friendly greens, darkest = busiest */
const PAPER_SCALE = ["#e3dac4", "#c9d6ae", "#a2bd86", "#6d9560", "#3f6b3c"];

export default function Activity() {
  // the calendar's code and its GitHub request only start once the section is
  // about to scroll into view, so they don't compete with the first paint
  const holderRef = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = holderRef.current;
    if (!el || near) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [near]);

  return (
    <section
      aria-labelledby="activity-title"
      className="relative mx-auto w-full max-w-[1240px] px-5 py-16 sm:px-8 md:py-20"
    >
      <SectionHeading
        index="04"
        kicker="activity log"
        title={<span id="activity-title">github / {githubConfig.username}</span>}
        note="proof that the keyboard wasn't decorative."
      />

      <div className="rise">
        <Paper tilt={0.5} className="tractor-feed relative px-6 py-7 sm:px-10">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-dashed border-ink/30 pb-3">
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-ink">
              {githubConfig.subtitle}
            </span>
            <a
              href={`https://github.com/${githubConfig.username}`}
              target="_blank"
              rel="noreferrer"
              className="marker-link font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-soft"
            >
              view on github ↗
            </a>
          </div>

          <div ref={holderRef} className="printout mt-6 overflow-x-auto pb-2 text-ink-soft">
            <div className="min-w-[720px]">
              {!near && calendarPlaceholder}
              {near && <GitHubCalendar
                username={githubConfig.username}
                colorScheme="light"
                theme={{ light: PAPER_SCALE, dark: PAPER_SCALE }}
                fontSize={githubConfig.fontSize}
                blockSize={githubConfig.blockSize}
                blockMargin={githubConfig.blockMargin}
                blockRadius={0}
                labels={{ totalCount: githubConfig.totalCountLabel }}
                errorMessage={githubConfig.errorState.title}
                tooltips={{
                  activity: {
                    text: (activity) => {
                      const date = new Date(activity.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      });
                      return `${activity.count} contribution${activity.count === 1 ? "" : "s"} on ${date}`;
                    },
                  },
                }}
              />}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
            <Annotation className="text-blue">
              <RevealText text="green squares are not the job. shipping is." />
            </Annotation>
            <StampReveal>
              <Stamp tone="ink">printed on demand</Stamp>
            </StampReveal>
          </div>
        </Paper>
        <OpenSourceSlip />
      </div>
    </section>
  );
}
