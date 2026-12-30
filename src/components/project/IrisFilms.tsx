"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Maximize, Minimize, Pause, Play, RotateCcw } from "lucide-react";
import styles from "./Iris.module.css";

const films = [
  {
    id: "walkthrough",
    label: "Site walkthrough",
    src: "/videos/Supraja_IRIS_Hero_With_Lemon_Tree_HD.mp4",
    poster: "/videos/supraja-iris-hero-poster.webp",
  },
  {
    id: "projection",
    label: "After completion",
    src: "/videos/iris-resort-720p.mp4",
    poster: "/videos/iris-resort-poster.webp",
  },
];

export default function IrisFilms({
  children,
  description,
}: {
  children: ReactNode;
  description: string;
}) {
  const player = useRef<HTMLVideoElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const wanted = useRef(true);
  const visible = useRef(false);
  const seen = useRef(new Set<string>());
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [full, setFull] = useState(false);
  const [failed, setFailed] = useState(false);
  const [fallback, setFallback] = useState(false);
  const film = films[index];

  function play() {
    const video = player.current;
    if (!video || !wanted.current || document.hidden || !visible.current)
      return;
    // Preserve muted inline playback across source changes and page restores.
    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.autoplay = true;
    if (!video.paused) return;
    void video.play().catch((error: DOMException) => {
      if (video.paused && error.name !== "AbortError") setPlaying(false);
    });
  }

  useEffect(() => {
    const video = player.current!;
    const area = frame.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    // Let the browser decide whether the connection supports autoplay.
    wanted.current = !motion.matches;
    function sync() {
      if (document.hidden || !visible.current || !wanted.current) {
        video.autoplay = false;
        video.pause();
        setPlaying(false);
      } else if (!video.paused) {
        // Native playback can begin before React attaches media listeners.
        setPlaying(true);
      } else play();
    }
    function reduce() {
      if (motion.matches) {
        wanted.current = false;
        sync();
      }
    }
    function resize() {
      setFull(document.fullscreenElement === area);
    }
    function checkViewport() {
      const rect = area.getBoundingClientRect();
      visible.current = rect.bottom > 0 && rect.top < window.innerHeight;
      sync();
    }
    // Start on first mount without waiting for the initial observer notification.
    checkViewport();
    const observer = typeof IntersectionObserver === "undefined"
      ? null
      : new IntersectionObserver(checkViewport);
    if (observer) observer.observe(area);
    else window.addEventListener("scroll", checkViewport, { passive: true });
    window.addEventListener("pageshow", checkViewport);
    video.addEventListener("canplay", sync);
    document.addEventListener("visibilitychange", sync);
    document.addEventListener("fullscreenchange", resize);
    motion.addEventListener("change", reduce);
    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", checkViewport);
      window.removeEventListener("pageshow", checkViewport);
      video.removeEventListener("canplay", sync);
      video.autoplay = false;
      document.removeEventListener("visibilitychange", sync);
      document.removeEventListener("fullscreenchange", resize);
      motion.removeEventListener("change", reduce);
      video.pause();
    };
  }, []);

  useEffect(() => {
    play();
  }, [index, fallback]);

  function choose(next: number) {
    const video = player.current!;
    setFailed(false);
    wanted.current = true;
    if (progress.current) progress.current.style.transform = "scaleX(0)";
    if (next === index) {
      if (video.error) video.load();
      else video.currentTime = 0;
      play();
    } else {
      setIndex(next);
    }
  }

  async function expand() {
    const video = player.current as HTMLVideoElement & {
      webkitEnterFullscreen?: () => void;
    };
    try {
      if (full) await document.exitFullscreen();
      else if (frame.current?.requestFullscreen)
        await frame.current.requestFullscreen();
      else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
      else video.controls = true;
    } catch {
      video.controls = true;
    }
  }

  return (
    <div className={styles.stage} ref={frame}>
      <video
        ref={player}
        muted
        playsInline
        autoPlay
        preload="auto"
        poster={film.poster}
        src={!index && fallback ? "/videos/supraja-iris-hero.webm" : film.src}
        aria-label={
          index
            ? "Architectural visualisation of the proposed resort after completion"
            : description
        }
        onPlaying={() => {
          setPlaying(true);
          if (seen.current.has(film.id)) return;
          seen.current.add(film.id);
          window.dispatchEvent(
            new CustomEvent("supraja:analytics", {
              detail: {
                event_type: "iris_video_play",
                element_type: "video",
                element_id: film.id,
                link_text: film.label,
              },
            }),
          );
        }}
        onPause={(event) => { if (!event.currentTarget.ended) setPlaying(false); }}
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          if (progress.current && v.duration)
            progress.current.style.transform =
              "scaleX(" + v.currentTime / v.duration + ")";
        }}
        onEnded={() => {
          if (wanted.current) choose(1 - index);
        }}
        onError={() => {
          if (!index && !fallback) setFallback(true);
          else {
            setFailed(true);
            setPlaying(false);
          }
        }}
      />
      <div className={styles.copy}>{children}</div>
      <div className={styles.console}>
        <div className={styles.controls}>
          {films.map((item, i) => (
            <button
              type="button"
              key={item.id}
              aria-pressed={index === i}
              onClick={() => choose(i)}
            >
              <span>0{i + 1}</span>
              {item.label}
            </button>
          ))}
          <div className={styles.tools}>
            <button
              type="button"
              aria-label={playing ? "Pause film" : "Play film"}
              onClick={() => {
                if (failed) return choose(index);
                wanted.current = !playing;
                if (playing && player.current) {
                  player.current.autoplay = false;
                  player.current.pause();
                } else play();
              }}
            >
              {playing ? <Pause /> : <Play />}
            </button>
            <button
              type="button"
              aria-label="Replay film"
              onClick={() => choose(index)}
            >
              <RotateCcw />
            </button>
            <button
              type="button"
              aria-label={full ? "Exit fullscreen" : "Fullscreen"}
              onClick={expand}
            >
              {full ? <Minimize /> : <Maximize />}
            </button>
          </div>
        </div>
        <div className={styles.track}>
          <div ref={progress} />
        </div>
        <p>
          {index
            ? "Architectural visualisation · Proposed design"
            : "Actual site footage · Kamkole"}
          {failed && " · Unavailable. Press play to retry."}
        </p>
      </div>
    </div>
  );
}
