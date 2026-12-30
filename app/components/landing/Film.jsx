"use client";

import { useEffect, useRef, useState } from "react";

/** Silent background loop from /public/video. Always starts by itself while on screen (owner's choice); the visitor can pause it. */
export default function Film({ name, className = "" }) {
  const ref = useRef(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    video.muted = true;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) video.pause();
      else if (!stopped.current) video.play().catch(() => {});
    }, { rootMargin: "120px 0px" });
    io.observe(video);
    /* If the browser refuses autoplay (battery saver), start on the first touch or key. */
    const retry = () => {
      const r = video.getBoundingClientRect();
      if (video.paused && !stopped.current && r.bottom > 0 && r.top < window.innerHeight) video.play().catch(() => {});
    };
    window.addEventListener("pointerdown", retry, { once: true });
    window.addEventListener("keydown", retry, { once: true });
    return () => { io.disconnect(); window.removeEventListener("pointerdown", retry); window.removeEventListener("keydown", retry); };
  }, []);

  const toggle = () => {
    stopped.current = playing;
    if (playing) ref.current.pause();
    else ref.current.play().catch(() => {});
  };

  return (
    <div className={`sdl-film ${className}`}>
      <video ref={ref} src={`/video/${name}.mp4`} poster={`/video/${name}.jpg`} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button type="button" onPointerDown={(e) => e.stopPropagation()} onClick={toggle} aria-label={playing ? "Pause background video" : "Play background video"}>
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d={playing ? "M3 2h2.6v10H3zM8.4 2H11v10H8.4z" : "M3.5 1.5 12 7l-8.5 5.5z"} /></svg>
      </button>
    </div>
  );
}
