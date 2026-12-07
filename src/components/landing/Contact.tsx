import { quote } from "@/config/Quote";
import { Annotation, Divider, Paper, Tape } from "@/components/paper";
import { RevealText } from "@/components/paper/RevealText";
import { PaperPlaneLink } from "@/components/common/PaperPlaneLink";
import { ContactGarden } from "@/components/landing/ContactGarden";
import SocialLinks from "@/components/common/SocialLinks";
import { SummarizeStickers } from "@/components/landing/SummarizeStickers";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative mx-auto w-full max-w-[1240px] px-5 py-16 sm:px-8 md:py-24"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* the note */}
        <div className="rise lg:col-span-7">
          <Paper tilt={-1} className="relative px-6 py-9 sm:px-10 sm:py-12" torn>
            <Tape className="left-10 -top-3" rotate={-7} />

            <span className="label text-red">one last note</span>

            <h2
              id="contact-title"
              className="mt-4 text-[clamp(2rem,5.6vw,3.4rem)] uppercase leading-[0.95] text-ink"
            >
              Got an interesting
              <br /> problem?
            </h2>

            <p className="mt-5 max-w-lg font-serif text-[1.02rem] leading-[1.75] text-ink-soft">
              Always open to discussing product architecture, full-stack
              development, or new opportunities. Let&apos;s make something
              exceptional.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <PaperPlaneLink
                href="mailto:kuntalrathod77@gmail.com"
                className="group relative inline-block overflow-hidden border-2 border-ink bg-ink px-5 py-2.5 font-mono text-[0.75rem] font-bold uppercase tracking-[0.16em] text-paper shadow-[3px_3px_0_rgba(28,25,23,0.25)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
              >
                {/* ink sweep — same red wipe as "say hello" in the hero */}
                <span
                  aria-hidden
                  className="absolute inset-0 origin-left scale-x-0 bg-red transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
                <span className="relative">send a message ↗</span>
              </PaperPlaneLink>
              <Annotation className="text-blue">
                <RevealText text="I actually read these" />
              </Annotation>
            </div>

            <Divider className="my-8 max-w-sm" />

            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-5">
              <SocialLinks size="md" />
              <SummarizeStickers />
            </div>
          </Paper>
        </div>

        {/* a card that has been on the desk a while */}
        <aside className="rise lg:col-span-5 lg:pt-10">
          <Paper tilt={1.8} className="grid-paper px-6 py-8">
            <span className="label">taped to the monitor</span>
            <blockquote className="mt-4 font-cormorant text-[1.22rem] italic leading-[1.55] text-ink">
              <RevealText text={`“${quote.quote}”`} stagger={0.03} />
            </blockquote>
            <p className="mt-4 hand text-ink-soft">
              <RevealText text={`— ${quote.author}`} />
            </p>
          </Paper>

          <div className="mt-10">
            <ContactGarden />
          </div>
          <p className="mt-8 pl-2 font-mono text-[0.72rem] leading-relaxed text-ink-faint">
            kuntalrathod.dev
            <br />
            built somewhere between coffee, code &amp; curiosity.
          </p>
        </aside>
      </div>
    </section>
  );
}
