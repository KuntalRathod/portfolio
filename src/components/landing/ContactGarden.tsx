"use client";
import { useEffect, useRef } from "react";
import { Garden } from "@/lib/garden";
import { Paper, Tape } from "@/components/paper";

const GREETING = "hello";
const MAX = 14;

const cssVar = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

/** A word that grows into a small garden. Click it and type: space cuts the stems, backspace withers, enter clears. */
export function ContactGarden() {
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const field = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const canvas = cv.current, box = wrap.current, input = field.current;
    if (!canvas || !box || !input) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const family = () => cssVar("--font-archivo-black") || '"Archivo Black", Impact, sans-serif';
    // the site's own colour tokens, read live so they stay the single source of truth
    const colors = () => {
      const card = cssVar("--color-paper-card") || "#f7f3e9";
      return { red: cssVar("--color-red"), blue: cssVar("--color-blue"), line: card, text: cssVar("--color-ink"), vein: card };
    };
    const garden = new Garden(canvas, family(), colors, { reduced });
    const size = () => {
      const r = box.getBoundingClientRect();
      if (r.width) garden.resize(r.width, r.height, window.devicePixelRatio || 1);
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(box);
    document.fonts?.load(`400 100px ${family()}`).then(() => garden.setFont(family())).catch(() => {});

    let prev = "";
    let visible = false, raf = 0, greeted = false, greeting: number[] = [];
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      garden.frame(t);
    };
    const run = () => {
      const want = visible && !document.hidden;
      if (want && !raf) raf = requestAnimationFrame(loop);
      else if (!want && raf) { cancelAnimationFrame(raf); raf = 0; }
    };
    const finishGreeting = () => {
      greeting.forEach(clearTimeout);
      greeting = [];
    };
    const greet = () => {
      greeted = true;
      [...GREETING].forEach((ch, i) => {
        if (reduced) garden.add(ch, true);
        else greeting.push(window.setTimeout(() => garden.add(ch), 350 + i * 150));
      });
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !greeted) greet();
      run();
    }, { threshold: 0.35 });
    io.observe(box);
    const onVis = () => run();
    document.addEventListener("visibilitychange", onVis);

    // typing goes through a hidden input, so phone keyboards work too; the garden follows its diff
    const onInput = () => {
      const v = input.value.replace(/[\u0000-\u001f]/g, "");
      if (v !== input.value) input.value = v;
      let p = 0;
      while (p < prev.length && p < v.length && prev[p] === v[p]) p++;
      for (let i = prev.length - p; i > 0; i--) garden.backspace();
      for (const ch of v.slice(p)) garden.add(ch, reduced);
      prev = v;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        e.preventDefault();
        input.value = "";
        prev = "";
        garden.witherAll();
      }
    };
    const onFocus = () => {
      finishGreeting();
      garden.focused = true;
      // the first click clears the greeting so a visitor starts on a bare page
      if (garden.text()) { garden.witherAll(); input.value = ""; prev = ""; }
    };
    const onBlur = () => { garden.focused = false; };
    input.addEventListener("input", onInput);
    input.addEventListener("keydown", onKey);
    input.addEventListener("focus", onFocus);
    input.addEventListener("blur", onBlur);

    const move = (e: PointerEvent) => {
      const r = box.getBoundingClientRect();
      garden.setPointer([e.clientX - r.left, e.clientY - r.top]);
    };
    const leave = () => garden.setPointer(null);
    box.addEventListener("pointermove", move);
    box.addEventListener("pointerleave", leave);

    return () => {
      finishGreeting();
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      input.removeEventListener("input", onInput);
      input.removeEventListener("keydown", onKey);
      input.removeEventListener("focus", onFocus);
      input.removeEventListener("blur", onBlur);
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <Paper tilt={-1.4} className="relative px-5 pb-4 pt-6">
      <Tape className="right-8 -top-3" rotate={5} />
      <span className="label">a small garden</span>
      <div
        ref={wrap}
        onClick={() => field.current?.focus({ preventScroll: true })}
        className="relative mt-2 h-[210px] cursor-text rounded-[2px] outline-offset-4 focus-within:outline focus-within:outline-1 focus-within:outline-ink/30"
      >
        <canvas ref={cv} aria-hidden className="absolute inset-0 h-full w-full" />
        <input
          ref={field}
          aria-label="Type a word to grow a garden"
          maxLength={MAX}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          className="pointer-events-none absolute left-0 top-0 size-px opacity-0"
          style={{ fontSize: 16 }}
        />
      </div>
      <p className="mt-2 font-mono text-[0.68rem] leading-relaxed text-ink-faint">
        click and type · space cuts · backspace withers · enter clears
      </p>
    </Paper>
  );
}
