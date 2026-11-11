import Image from "next/image";
import { Link } from "next-view-transitions";

import { HeroConfig } from "@/config/Hero";
import { getYearsOfExperience } from "@/config/Experience";
import { Arrow, Circled, Polaroid, Stamp, Tape } from "@/components/paper";
import { RevealText } from "@/components/paper/RevealText";
import { StampReveal } from "@/components/paper/StampReveal";
import { TickerNumber } from "@/components/paper/TickerNumber";
import { HeroHeadline } from "@/components/landing/HeroHeadline";
import { InkTrail } from "@/components/landing/InkTrail";
import SocialLinks from "@/components/common/SocialLinks";
import { SummarizeStickers } from "@/components/landing/SummarizeStickers";

/**
 * A highlighter swipe across the lower half of a phrase, like a marker pass
 * on printed paper. `bg-transparent` cancels the browser's default solid
 * yellow for <mark>, and `box-decoration-break: clone` keeps the swipe intact
 * when the phrase wraps onto a second line.
 */
function Mark({ children }: { children: React.ReactNode }) {
  return (
    <mark className="-mx-0.5 rounded-[2px] bg-transparent bg-[linear-gradient(transparent_52%,rgba(246,224,122,0.9)_52%)] px-0.5 text-ink [box-decoration-break:clone]">
      {children}
    </mark>
  );
}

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
          {/* one intro line: who, what, and the experience stamp (no separate name label or subtitle) */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h1 className="font-mono text-[0.95rem] text-ink-soft">
              Hi, I&apos;m <strong className="font-bold text-ink">Kuntal Rathod</strong>, a
              full-stack developer.
            </h1>
            <StampReveal>
              <Stamp tone="blue" className="rotate-0">
                <TickerNumber value={yearsOfExperience} delay={0.35} />+ yrs experience
              </Stamp>
            </StampReveal>
          </div>

          <div aria-hidden className="rule-hand mt-5 w-full max-w-lg" />

          {/* the big statement */}
          <HeroHeadline />

          <p className="mt-7 max-w-xl font-serif text-[1.05rem] leading-relaxed text-ink-soft">
            Based in Rajkot,{" "}
            <Mark>open to relocating anywhere in India</Mark>. At{" "}
            <a
              href="https://thinkerskytech.com"
              target="_blank"
              rel="noreferrer"
              className="ink-link font-semibold text-ink"
            >
              ThinkerSky
            </a>{" "}
            I build
            financial and operational software with React, Node.js and MySQL:
            multi-currency workflows, reporting and approvals. On the side I ship{" "}
            <Link href="/projects/paynudge" className="ink-link">
              PayNudge
            </Link>{" "}
            (AI drafts the awkward invoice follow-up, you approve every send;{" "}
            <Mark>380+ automated tests</Mark>) and{" "}
            <Link href="/projects/paperkit" className="ink-link">
              PaperKit
            </Link>{" "}
            (34 PDF tools that <Mark>never upload your files</Mark>).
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
            <Link
              href="/#projects"
              data-sound="flip"
              className="group relative overflow-hidden border-2 border-ink bg-paper-card px-4 py-2 font-mono text-[0.75rem] font-bold uppercase tracking-[0.14em] text-ink shadow-[3px_3px_0_rgba(28,25,23,0.15)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span
                aria-hidden
                className="absolute inset-0 origin-left scale-x-0 bg-ink transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
              <span className="relative transition-colors duration-300 group-hover:text-paper">
                see my work ↓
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
              sub="starts with the user's problem"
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

            {/* three stamps pressed onto the photo's top-right corner: the range, at a glance */}
            <div className="absolute -right-3 top-10 z-10 flex flex-col items-end gap-1.5">
              <StampReveal soft delay={0.9}>
                <Stamp tone="blue" className="rotate-[-4deg] bg-paper-card/90">
                  engineering
                </Stamp>
              </StampReveal>
              <StampReveal soft delay={1.05}>
                <Stamp tone="red" className="rotate-[2deg] bg-paper-card/90">
                  design
                </Stamp>
              </StampReveal>
              <StampReveal soft delay={1.2}>
                <Stamp tone="mustard" className="rotate-[-2deg] bg-paper-card/90">
                  product
                </Stamp>
              </StampReveal>
            </div>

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

          {/* handwritten margin note: points at the proof, doesn't repeat the pitch */}
          <div className="mt-10 flex items-start gap-2 pl-2 lg:mt-8 lg:justify-end lg:pr-6">
            <Arrow dir="down" className="mt-1 h-4 w-8 text-ink-faint" />
            <p className="hand max-w-[15rem] text-ink-soft">
              <RevealText text="don't take my word for it. live demos, source code and" />{" "}
              <Circled className="mx-1.5">
                <RevealText text="case studies" delay={0.9} />
              </Circled>{" "}
              <RevealText text="are just below." delay={0.95} />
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
