"use client";

import { FormEvent, useState } from "react";
import styles from "./Footer.module.css";

export function Footer() {
  const year = new Date().getFullYear();
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <footer className={styles.footer} id="contact">
      <div className={`container ${styles.inner}`}>
        <div className={styles.brandBlock}>
          <p className={styles.brand}>KTS</p>
          <p className={styles.tagline}>Transport services with receipts you can trust.</p>
        </div>

        <form className={styles.form} onSubmit={onSubmit} aria-label="Lead capture form">
          <label className={styles.label} htmlFor="lead-email">
            Get route updates and product notes
          </label>
          <div className={styles.fieldRow}>
            <input
              id="lead-email"
              name="email"
              type="email"
              className={styles.input}
              placeholder="you@company.com"
              required
              autoComplete="email"
            />
            <button type="submit" className={styles.submit}>
              {sent ? "On the list" : "Subscribe"}
            </button>
          </div>
          <p className={styles.hint} role="status">
            {sent
              ? "Thanks. We will only email when it is worth your time."
              : "No spam. Unsubscribe anytime."}
          </p>
        </form>

        <nav className={styles.links} aria-label="Footer">
          <a className={styles.link} href="#privacy">
            Privacy
          </a>
          <a className={styles.link} href="#terms">
            Terms
          </a>
          <a className={styles.link} href="mailto:hello@kts.io">
            Contact
          </a>
        </nav>

        <div className={styles.social}>
          <a
            className={styles.socialLink}
            href="https://twitter.com"
            aria-label="KTS on X"
            target="_blank"
            rel="noreferrer"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.socialIcon}>
              <path
                fill="currentColor"
                d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
              />
            </svg>
          </a>
          <a
            className={styles.socialLink}
            href="https://linkedin.com"
            aria-label="KTS on LinkedIn"
            target="_blank"
            rel="noreferrer"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.socialIcon}>
              <path
                fill="currentColor"
                d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
              />
            </svg>
          </a>
          <a
            className={styles.socialLink}
            href="https://github.com"
            aria-label="KTS on GitHub"
            target="_blank"
            rel="noreferrer"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.socialIcon}>
              <path
                fill="currentColor"
                d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
              />
            </svg>
          </a>
        </div>

        <p className={styles.copy}>
          {year} KTS. All rights reserved.
        </p>

        <div className={styles.legal}>
          <p id="privacy" className={styles.legalText}>
            <strong className={styles.legalTitle}>Privacy.</strong> We use your
            details to confirm rides, send receipts, and respond to support. We do
            not sell contact lists.
          </p>
          <p id="terms" className={styles.legalText}>
            <strong className={styles.legalTitle}>Terms.</strong> Fares lock at
            dispatch unless the route, time window, or vehicle class changes in a
            way that affects cost.
          </p>
        </div>
      </div>
    </footer>
  );
}
