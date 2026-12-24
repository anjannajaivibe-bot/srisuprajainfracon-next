"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import styles from "./HeroSection.module.css";
import Link from "next/link";

const trustBadges = [
  "Real Estate Development Since 2003",
  "Projects Across Key Hyderabad Locations",
  "DTCP & RERA Details Available",
];

const projectLinks = [
  { name: "Supraja IRIS", href: "/projects/supraja-iris-resort-plots" },
  { name: "Bridge County", href: "/projects/bridge-county" },
  { name: "Sindhu Sarovar", href: "/projects/sindhu-sarovar" },
  { name: "Subhash Meadows", href: "/projects/subhash-meadows" },
];

const legacyProjects = [
  "Sai Sreenivasam Apartments, Nallagandla",
  "Sreenivasa Anandam Apartments, Huda Trade Centre",
  "Supraja Harmony Villas, Ameenpur",
  "Supraja Harivillu Open Plots, Beeramguda",
  "Supraja Marvel Open Plots, Isnapur",
  "Supraja IIT Technopark Open Plots, IIT Kandi",
  "Many more projects completed",
];

function filmTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  return [minutes, seconds % 60].map(value => String(value).padStart(2, "0")).join(":");
}

const HeroSection = () => {
  const film = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [duration, setDuration] = useState(263);

  useEffect(() => {
    const video = film.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    const sync = () => {
      video.autoplay = !reduced.matches;
      if (reduced.matches) video.pause();
      else void video.play().catch(() => setPlaying(false));
    };
    sync();
    reduced.addEventListener("change", sync);
    return () => reduced.removeEventListener("change", sync);
  }, []);

  function togglePlayback() {
    const video = film.current;
    if (!video) return;
    if (video.paused) {
      video.muted = true;
      if (video.error) video.load();
      void video.play().catch(() => setPlaying(false));
    }
    else video.pause();
  }

  return (
    <section aria-labelledby="homepage-hero-title" className="relative overflow-hidden bg-[#071525]" data-paused={!playing}>
      <div className={styles.stage}>
        <video ref={film} className={styles.film} muted loop playsInline preload="metadata"
          poster="/videos/iris-resort-poster.webp" src="/videos/iris-walkthrough-720p.mp4"
          disablePictureInPicture aria-hidden="true" tabIndex={-1}
          onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
          onLoadedMetadata={event => setDuration(Math.floor(event.currentTarget.duration))}
          onTimeUpdate={event => setSeconds(Math.floor(event.currentTarget.currentTime))} />
        <div className={styles.kicker}>Supraja IRIS &nbsp; / &nbsp; Kamkole · NH-65</div>
        <h1 id="homepage-hero-title" className={styles.title}>
          Premium <span className="whitespace-nowrap">Resort-Themed</span>{" "}
          <em>Plots Near Hyderabad</em>
        </h1>
        <p className={styles.intro}>Explore Supraja IRIS, adjacent to Woxsen University on NH‑65, in the RRR &amp; NIMZ growth corridor.</p>
        <div className={styles.actions}>
          <Link href="/contact-us?intent=site-visit" className={styles.book}>
            Book a Site Visit <ArrowRight size={19} aria-hidden="true" />
          </Link>
          <a className={styles.watch} href="https://www.youtube.com/watch?v=RDu6yV2rIFU" target="_blank" rel="noopener noreferrer">
            <span className={styles.circle}><Play size={16} fill="currentColor" aria-hidden="true" /></span>
            Watch on YouTube
          </a>
        </div>
        <div className={styles.bar}>
          <button type="button" className={styles.circle} onClick={togglePlayback}
            aria-label={playing ? "Pause background video and marquee" : "Play background video and marquee"}>
            {playing ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}
            {!playing && <span>Play video</span>}
          </button>
          <span aria-hidden="true" className={styles.clock}>{filmTime(seconds)} / {filmTime(duration)}</span>
          <span>Architectural visualization</span>
        </div>
      </div>

      <div className="relative z-10 border-y border-white/15 bg-[#05101D] text-white">
        <div className="mx-auto flex max-w-[1600px] flex-col lg:flex-row lg:items-center">
          <div className="shrink-0 border-b border-white/15 px-6 py-4 text-[10px] font-bold uppercase tracking-[0.16em] text-[#E8D7A5] lg:border-b-0 lg:border-r">
            Completed Projects
          </div>
          <div className="relative min-w-0 flex-1 overflow-hidden py-4" aria-label="Our completed projects">
            <div className="legacy-marquee-track">
              <div className="legacy-marquee-group">
                {legacyProjects.map((project) => <span className="legacy-marquee-item" key={project}>{project}</span>)}
              </div>
              <div aria-hidden="true" className="legacy-marquee-group">
                {legacyProjects.map((project) => <span className="legacy-marquee-item" key={project}>{project}</span>)}
              </div>
            </div>
          </div>
        </div>
      </div>

      <nav aria-label="Featured projects" className="relative border-y border-white/15 bg-[#0B1B2D] text-white">
        <div className="mx-auto flex max-w-[1600px] flex-col lg:flex-row lg:items-stretch">
          <div className="flex shrink-0 items-center border-b border-white/15 px-6 py-4 text-[10px] font-bold uppercase tracking-[0.16em] text-[#E8D7A5] lg:w-[175px] lg:border-b-0 lg:border-r">
            Featured Projects
          </div>
          <div className="grid flex-1 grid-cols-2 md:grid-cols-4">
            {projectLinks.map((project, index) => (
              <Link href={project.href} key={project.name} className="group flex min-h-16 items-center gap-3 border-r border-b border-white/10 px-5 py-4 transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#E5C078] md:border-b-0">
                <span className="text-[10px] text-[#C6AC78]">{String(index + 1).padStart(2, "0")}</span>
                <span className="min-w-0 flex-1 font-display text-base font-semibold leading-tight text-white group-hover:text-[#E5C078]">{project.name}</span>
                <span aria-hidden="true" className="text-[#C6AC78]">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </nav>

      <div className="bg-[#faf9f6] px-6 py-8 text-center text-[#10233a]">
        <p className="mx-auto max-w-3xl leading-7">Sri Supraja Infracon, established in 2003, offers resort-themed plots at Supraja IRIS and plotted developments across Kamkole, Sangareddy, Mominpet and Indrakaran.</p>
        <div className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-semibold">
          {trustBadges.map(badge => <span key={badge}>{badge}</span>)}
        </div>
        <Link href="/projects" className="mt-4 inline-block font-semibold underline underline-offset-4">Explore All Projects →</Link>
      </div>
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 bg-[#05101D] px-5 py-4 text-[11px] text-[#E8D7A5]">
        <Link href="/projects" className="underline underline-offset-4 hover:text-white">Project Brochures</Link>
        <Link href="/projects" className="underline underline-offset-4 hover:text-white">Location Advantages</Link>
        <a href="https://www.rera.telangana.gov.in/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-white">Telangana RERA</a>
        <a href="https://dtcp.telangana.gov.in/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-white">Telangana DTCP</a>
      </div>
    </section>
  );
};
export default HeroSection;

