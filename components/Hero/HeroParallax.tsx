"use client";

import { useEffect, useState } from "react";
import styles from "./Hero.module.css";

export function HeroParallax() {
  const [y, setY] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const onScroll = () => {
      setY(window.scrollY * 0.08);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={styles.parallax}
      style={{ transform: `translate3d(0, ${y}px, 0)` }}
      aria-hidden="true"
    />
  );
}
