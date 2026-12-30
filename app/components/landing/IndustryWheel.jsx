"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
/** Scrolling turns a wheel of industry names; the photo in the round window rolls with it. */
export default function IndustryWheel({ items, title }) {
  const track = useRef(null);
  const stage = useRef(null);
  const [active, setActive] = useState(0);
  const last = items.length - 1;

  useEffect(() => {
    let raf = 0, current = null, shown = 0, lastTop = 0, still = 0;
    const tick = () => {
      const room = track.current.offsetHeight - stage.current.offsetHeight;
      const top = track.current.getBoundingClientRect().top - parseFloat(getComputedStyle(stage.current).top);
      still = top === lastTop ? still + 1 : 0;
      lastTop = top;
      let target = clamp(-top / room, 0, 1) * last;
      if (still > 6) target = Math.round(target); // scrolling stopped: settle on the nearest industry
      current = current === null ? target : current + (target - current) * 0.11;
      if (Math.abs(target - current) < 0.001) current = target;
      stage.current.style.setProperty("--p", current.toFixed(4));
      const next = Math.round(current);
      if (next !== shown) setActive((shown = next));
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(tick);
    });
    io.observe(track.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [last]);

  /* Keyboard focus turns the wheel to the focused name. */
  const goTo = (i) => {
    if (i === active) return;
    const room = track.current.offsetHeight - stage.current.offsetHeight;
    const start = track.current.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(stage.current).top);
    window.scrollTo({ top: start + (i / last) * room });
  };

  return (
    <section className="sdl-wheel" ref={track} style={{ "--n": items.length }}>
      <div className="sdl-wheel-stage" ref={stage}>
        <div className="sd-container">
          <h2>{title}</h2>
          <ul>
            {items.map((it, i) => (
              <li key={it.href} style={{ "--i": i }} className={i === active ? "is-on" : ""}>
                <Link href={it.href} onFocus={(e) => e.target.matches(":focus-visible") && goTo(i)}>{it.name}</Link>
              </li>
            ))}
          </ul>
          <p key={active} className="sdl-wheel-line">{items[active].line}</p>
          <div className="sdl-lens" aria-hidden="true">
            {items.map((it, i) => (
              <span key={it.href} style={{ "--i": i }}><Image src={it.image} alt="" fill sizes="(min-width: 1024px) 600px, 80vw" /></span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
