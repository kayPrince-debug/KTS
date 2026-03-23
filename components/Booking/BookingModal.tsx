"use client";

import { useEffect, useId, useRef, useState } from "react";
import styles from "./BookingModal.module.css";

type BookingModalProps = {
  open: boolean;
  onClose: () => void;
};

export function BookingModal({ open, onClose }: BookingModalProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const [mountedOpen, setMountedOpen] = useState(false);
  const [animOpen, setAnimOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    returnFocusRef.current = document.activeElement as HTMLElement | null;
    queueMicrotask(() => setMountedOpen(true));
    const id = requestAnimationFrame(() => setAnimOpen(true));
    return () => cancelAnimationFrame(id);
  }, [open]);

  useEffect(() => {
    if (open || !mountedOpen) return;
    queueMicrotask(() => setAnimOpen(false));
    const t = window.setTimeout(() => {
      setMountedOpen(false);
      setSubmitted(false);
      const el = returnFocusRef.current;
      returnFocusRef.current = null;
      el?.focus?.();
    }, 380);
    return () => window.clearTimeout(t);
  }, [open, mountedOpen]);

  useEffect(() => {
    if (!mountedOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mountedOpen]);

  useEffect(() => {
    if (!mountedOpen || !open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mountedOpen, open, onClose]);

  useEffect(() => {
    if (!animOpen) return;
    const id = window.requestAnimationFrame(() => {
      if (submitted) {
        document.getElementById("booking-success-close")?.focus();
      } else {
        document.getElementById("booking-name")?.focus();
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, [animOpen, submitted]);

  useEffect(() => {
    if (!animOpen || !mountedOpen || !open) return;
    const panel = panelRef.current;
    if (!panel) return;

    const selector =
      'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

    const getFocusable = () =>
      Array.from(panel.querySelectorAll<HTMLElement>(selector)).filter(
        (el) =>
          !el.hasAttribute("disabled") &&
          (el.offsetParent !== null || el.getClientRects().length > 0)
      );

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const focusable = getFocusable();
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (e.shiftKey) {
        if (active === first || (active && !panel.contains(active))) {
          e.preventDefault();
          last.focus();
        }
      } else if (active === last || (active && !panel.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown, true);
    return () => document.removeEventListener("keydown", onKeyDown, true);
  }, [animOpen, mountedOpen, open, submitted]);

  if (!mountedOpen) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className={`${styles.overlay} ${animOpen ? styles.overlayOpen : ""}`}
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        className={`${styles.panel} ${animOpen ? styles.panelOpen : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
      >
        <div className={styles.header}>
          <div>
            <h2 id={titleId} className={styles.title}>
              Complete your booking
            </h2>
            <p className={styles.subtitle}>
              Tell us where you are headed. A KTS coordinator confirms details
              and sends a secure payment link within minutes.
            </p>
          </div>
          <button
            type="button"
            className={styles.close}
            onClick={onClose}
            aria-label="Close booking dialog"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M6.4 5 12 10.6 17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4 6.4 19 5 17.6 10.6 12 5 6.4Z"
              />
            </svg>
          </button>
        </div>

        {submitted ? (
          <div className={styles.success}>
            <p className={styles.successTitle}>Request received</p>
            <p className={styles.successText}>
              Check your inbox for next steps. If you need immediate help, use
              the chat links in the corner.
            </p>
            <button
              id="booking-success-close"
              type="button"
              className={`ctaSecondary ${styles.successClose}`}
              onClick={onClose}
            >
              Close
            </button>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="booking-name">
                Full name
              </label>
              <input
                id="booking-name"
                name="name"
                className={styles.input}
                autoComplete="name"
                required
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="booking-email">
                Email
              </label>
              <input
                id="booking-email"
                name="email"
                type="email"
                className={styles.input}
                autoComplete="email"
                required
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="booking-phone">
                Phone
              </label>
              <input
                id="booking-phone"
                name="phone"
                type="tel"
                className={styles.input}
                autoComplete="tel"
                required
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="booking-trip">
                Trip type
              </label>
              <select
                id="booking-trip"
                name="trip"
                className={styles.select}
                defaultValue="commute"
                required
              >
                <option value="commute">Daily commute</option>
                <option value="airport">Airport transfer</option>
                <option value="regional">Regional route</option>
                <option value="freight">Freight or cargo</option>
              </select>
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="booking-notes">
                Pickup and destination
              </label>
              <textarea
                id="booking-notes"
                name="notes"
                className={styles.textarea}
                placeholder="Addresses, times, special requirements"
                required
              />
            </div>
            <button type="submit" className={`ctaPrimary ${styles.submit}`}>
              Submit booking request
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
