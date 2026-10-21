import Image from "next/image";
import { Link } from "next-view-transitions";

import { HeroConfig } from "@/config/Hero";
import { getYearsOfExperience } from "@/config/Experience";
import { Annotation, Arrow, Circled, Polaroid, Stamp, Tape } from "@/components/paper";
import { HandwrittenText } from "@/components/paper/HandwrittenText";
import { RevealText } from "@/components/paper/RevealText";
import { StampReveal } from "@/components/paper/StampReveal";
import { TickerNumber } from "@/components/paper/TickerNumber";
import { HeroHeadline } from "@/components/landing/HeroHeadline";
import { InkTrail } from "@/components/landing/InkTrail";
import SocialLinks from "@/components/common/SocialLinks";
import { SummarizeStickers } from "@/components/landing/SummarizeStickers";

const STACK = ["react", "node.js", "typescript", "ai", "system design"];

export default function Hero() {
  const yearsOfExperience = getYearsOfExperience();

  return (
    <section
      id="about"
      className="relative mx-auto w-full max-w-[1240px] px-5 pb-16 pt-10 sm:px-8 md:pb-24 md:pt-14"
    >
      <InkTrail />
      <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
        {/* ---------------------------------------------------------- left */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h1 className="font-mono text-[0.95rem] font-bold uppercase tracking-[0.28em] text-ink">
              Kuntal Rathod
            </h1>
            <span className="label">curious about most of the stack</span>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-2">
            <p className="font-mono text-[0.78rem] lowercase text-ink-soft">
              full-stack developer / web · backend · system design
            </p>
            <StampReveal>
              <Stamp tone="blue" className="rotate-0">
                <TickerNumber value={yearsOfExperience} delay={0.35} />+ yrs experience
              </Stamp>
            </StampReveal>
          </div>

          <div aria-hidden className="rule-hand mt-5 w-full max-w-lg" />

          {/* the big statement */}
          <HeroHeadline />

          <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2">
            {STACK.map((tag) => (
              <span
                key={tag}
                className="border border-ink/25 bg-paper-2 px-2 py-0.5 font-mono text-[0.7rem] lowercase text-ink-soft"
              >
                {tag}
              </span>
            ))}
            <Annotation arrow="left" className="text-[1.05rem] text-blue">
              <HandwrittenText text="apps, models & the systems behind them" delay={0.3} />
            </Annotation>
          </div>

          <p className="mt-8 max-w-xl font-serif text-[1.05rem] leading-relaxed text-ink-soft">
            I build production-grade web applications that scale. Specializing in
            full-stack development, robust backend architectures, and
            intelligent AI integrations.
          </p>

          {/* actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="mailto:kuntalrathod77@gmail.com"
              data-sound="rustle"
              className="group relative overflow-hidden border-2 border-ink bg-ink px-4 py-2 font-mono text-[0.75rem] font-bold uppercase tracking-[0.14em] text-paper shadow-[3px_3px_0_rgba(28,25,23,0.25)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              {/* ink sweep — a red fill wipes in from the left on hover, like a highlighter pass */}
              <span
                aria-hidden
                className="absolute inset-0 origin-left scale-x-0 bg-red transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
              <span className="relative">say hello ↗</span>
            </Link>
            <Link
              href="/resume"
              data-sound="flip"
              className="group relative overflow-hidden border-2 border-ink bg-paper-card px-4 py-2 font-mono text-[0.75rem] font-bold uppercase tracking-[0.14em] text-ink shadow-[3px_3px_0_rgba(28,25,23,0.15)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              {/* ink sweep — the whole fill goes dark, same wipe, text flips to paper as it passes under */}
              <span
                aria-hidden
                className="absolute inset-0 origin-left scale-x-0 bg-ink transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
              <span className="relative transition-colors duration-300 group-hover:text-paper">
                résumé
              </span>
            </Link>
          </div>

          {/* socials, with hover-preview cards */}
          <SocialLinks size="md" className="mt-6" />
        </div>

        {/* --------------------------------------------------------- right */}
        <div className="relative lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[330px] lg:mt-6 lg:ml-auto lg:mr-2">
            <Tape className="left-1/2 -top-3 z-10 -translate-x-1/2" rotate={-3} />
            <Polaroid
              caption="Kuntal / 2026"
              sub="webapps, ai & the systems behind them"
              tilt={-2.2}
              signature
              signatureDelay={0.6}
            >
              <Image
                src="/assets/portfolio-img.jpg"
                alt="Kuntal Rathod"
                width={600}
                height={720}
                priority
                sizes="(max-width: 1024px) 330px, 330px"
                className="aspect-[5/6] w-full object-cover object-center saturate-[0.85] contrast-[1.03] sepia-[0.12]"
              />
            </Polaroid>

            {/* the india badge, stuck on like a sticker */}
            <span className="sticker absolute -bottom-7 -right-6 z-10 rotate-[-8deg] drop-shadow-[2px_2px_0_rgba(28,25,23,0.2)]">
              <Image
                src={HeroConfig.badge}
                alt="Made in India"
                width={72}
                height={72}
                className="size-16 object-contain"
              />
            </span>

            {/* two logo stickers stuck on the frame's left edge, beside the photo and clear of the face */}
            <SummarizeStickers className="absolute -left-5 top-[52%] z-20 lg:-left-8" />

            <div className="absolute -left-6 -top-7 z-10 hidden lg:block">
              <Stamp tone="green" dot pulse>
                available for work
              </Stamp>
            </div>
          </div>

          {/* handwritten margin note */}
          <div className="mt-10 flex items-start gap-2 pl-2 lg:mt-8 lg:justify-end lg:pr-6">
            <Arrow dir="up" className="mt-1 h-4 w-8 text-ink-faint" />
            <p className="hand max-w-[15rem] text-ink-soft">
              <RevealText text="currently building AI-driven web products end to end — frontend, backend, and the" />{" "}
              <Circled className="mx-1.5">
                <RevealText text="architecture" delay={0.9} />
              </Circled>{" "}
              <RevealText text="that holds it all together." delay={0.95} />
            </p>
          </div>
        </div>
      </div>

      {/* small stamp for mobile / tablet, where the desktop one is hidden */}
      <div className="mt-10 flex flex-wrap items-center gap-3 lg:hidden">
        <Stamp tone="green" dot pulse>
          available for work
        </Stamp>
        <span className="label">scroll ↓</span>
      </div>
    </section>
  );
}
