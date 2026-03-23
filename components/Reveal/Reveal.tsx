"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import styles from "./Reveal.module.css";

export type RevealVariant =
  | "fadeUp"
  | "fadeLeft"
  | "fadeRight"
  | "scale"
  | "blur";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  variant?: RevealVariant;
  delayMs?: number;
};

export function Reveal({
  children,
  className = "",
  variant = "fadeUp",
  delayMs = 0,
}: RevealProps) {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`${styles.root} ${styles[variant]} ${
        visible ? styles.visible : ""
      } ${className}`.trim()}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
}
