"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import styles from "./LemonTreeProgress.module.css";

export default function LemonTreeProgress({ compact = false }: { compact?: boolean }) {
  const slider = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = slider.current;
    if (!el) return;
    const labels = el.querySelectorAll("b");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const controller = new AbortController();
    const options = { signal: controller.signal };
    let position = 50;
    let direction = 1;
    let hover = false;
    let keyboard = false;
    let visible = false;
    let pointer: number | null = null;
    let timer: number;
    let frame: number;

    const show = (value: number) => {
      position = Math.min(100, Math.max(0, value));
      const percent = Math.round(position);
      const width = el.clientWidth;
      const fits = Array.from(labels, (label, i) =>
        label.offsetWidth + 6 <= width * (i ? 100 - position : position) / 100
      );
      el.style.setProperty("--split", position + "%");
      el.setAttribute("aria-valuenow", String(percent));
      el.setAttribute("aria-valuetext", percent + "% under construction, " + (100 - percent) + "% after completion");
      labels.forEach((label, i) => { label.style.opacity = fits[i] ? "1" : "0"; });
    };

    const pause = () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
    const paused = () => hover || keyboard || pointer !== null || !visible || reduced.matches || document.hidden;
    const sweep = () => {
      if (paused()) return;
      if (position >= 92) direction = -1;
      if (position <= 8) direction = 1;
      const from = position;
      const to = direction > 0 ? 92 : 8;
      const start = performance.now();
      const duration = Math.max(700, Math.abs(to - from) * 68);
      const tick = (now: number) => {
        if (paused()) return;
        const t = Math.max(0, Math.min(1, (now - start) / duration));
        show(t === 1 ? to : from + (to - from) * (1 - Math.cos(Math.PI * t)) / 2);
        if (t < 1) frame = requestAnimationFrame(tick);
        else timer = window.setTimeout(sweep, 450);
      };
      frame = requestAnimationFrame(tick);
    };
    const resume = (delay = 600) => {
      pause();
      if (!paused()) timer = window.setTimeout(sweep, delay);
    };
    const point = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      show(100 * (event.clientX - rect.left) / rect.width);
    };
    el.addEventListener("pointerleave", e => {
      if (e.pointerType === "mouse") { hover = false; resume(); }
    }, options);
    el.addEventListener("pointerdown", e => {
      if (!e.isPrimary || e.button !== 0) return;
      pause();
      keyboard = false;
      pointer = e.pointerId;
      el.setPointerCapture(pointer);
      point(e);
    }, options);
    el.addEventListener("pointermove", e => {
      // Scrolling under a stationary cursor fires pointerenter without mouse intent.
      if (e.pointerType === "mouse" && !hover) {
        hover = true;
        pause();
      }
      if (pointer === e.pointerId) point(e);
    }, options);
    const release = (e: PointerEvent) => {
      if (pointer !== e.pointerId) return;
      pointer = null;
      if (e.pointerType === "mouse") hover = el.matches(":hover");
      resume(e.pointerType === "touch" ? 3500 : 650);
    };
    el.addEventListener("pointerup", release, options);
    el.addEventListener("pointercancel", release, options);
    el.addEventListener("lostpointercapture", release, options);
    el.addEventListener("focus", () => {
      if (pointer === null && el.matches(":focus-visible")) { keyboard = true; pause(); }
    }, options);
    el.addEventListener("blur", () => { keyboard = false; resume(); }, options);
    el.addEventListener("keydown", e => {
      const steps: Record<string, number> = {
        ArrowRight: position + 5, ArrowUp: position + 5, ArrowLeft: position - 5,
        ArrowDown: position - 5, Home: 0, End: 100,
      };
      if (!Object.hasOwn(steps, e.key)) return;
      e.preventDefault();
      keyboard = true;
      pause();
      show(steps[e.key]);
    }, options);
    const resize = new ResizeObserver(() => show(position));
    resize.observe(el);
    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      resume(1000);
    });
    viewport.observe(el);
    reduced.addEventListener("change", () => resume(), options);
    document.addEventListener("visibilitychange", () => resume(), options);
    return () => {
      controller.abort();
      pause();
      viewport.disconnect();
      resize.disconnect();
    };
  }, []);

  return (
    <section id="construction-progress" className={styles.progress}>
      <div ref={slider} role="slider" tabIndex={0} className={styles.slider}
        aria-label="Lemon Tree Resort construction comparison" aria-describedby="lemon-tree-hint"
        aria-valuemin={0} aria-valuemax={100} aria-valuenow={50}>
        <div className={styles.panel}>
          <Image src="/images/lemon-tree/now.webp" alt="Lemon Tree Resort under construction at Supraja IRIS" width={740} height={380} unoptimized draggable={false} />
          <b>Under construction</b>
        </div>
        <div className={styles.panel}>
          <Image src="/images/lemon-tree/after.webp" alt="Architectural rendering of the resort entrance after completion" width={1440} height={738} unoptimized draggable={false} />
          <b>After completion</b>
        </div>
        <div className={styles.divider} aria-hidden="true">
          <svg viewBox="0 0 56 56">
            <circle cx="28" cy="28" r="26" fill="#0b253e" stroke="#f9d591" strokeWidth="3" />
            <path d="M22 20l-8 8 8 8M34 20l8 8-8 8" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>
      </div>
      <p id="lemon-tree-hint" className={styles.hint}>↔ Slide to see the resort after completion</p>
      <p className={styles.date}>Construction update · December 2026</p>
      <h2 className="font-display">Lemon Tree Resort Construction Progress</h2>
      <p className={styles.copy}>Construction of Lemon Tree Resort at Supraja IRIS is <strong>approximately 70% complete.</strong></p>
      <p className={styles.note}>The “After completion” view is an architectural rendering. The site footage shows a different angle.</p>
      {compact && <Link href="/projects/supraja-iris-resort-plots#construction-progress">Explore Supraja IRIS <span aria-hidden="true">→</span></Link>}
    </section>
  );
}
