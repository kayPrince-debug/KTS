"use client";

import styles from "./SocialFloating.module.css";

const ITEMS = [
  {
    label: "Chat on WhatsApp",
    href: "https://wa.me/15555550100",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.icon}>
        <path
          fill="currentColor"
          d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.53 0 .26 5.27.26 11.77c0 2.08.54 4.1 1.57 5.9L0 24l6.45-1.69a11.7 11.7 0 0 0 5.6 1.43h.01c6.53 0 11.8-5.27 11.8-11.77 0-3.15-1.23-6.11-3.34-8.49ZM12.07 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.98 1.04 1.06-3.88-.22-.36a9.34 9.34 0 0 1-1.43-4.98c0-5.18 4.22-9.4 9.42-9.4 2.52 0 4.88.98 6.66 2.76a9.36 9.36 0 0 1 2.75 6.64c-.01 5.18-4.23 9.39-9.41 9.39Zm5.45-7.44c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.68-1.64-.93-2.25-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.08 2.89 1.23 3.09.15.2 2.12 3.24 5.14 4.55.72.31 1.28.5 1.72.64.72.23 1.37.2 1.88.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.29.18-1.42-.08-.12-.27-.2-.57-.35Z"
        />
      </svg>
    ),
  },
  {
    label: "Follow on Instagram",
    href: "https://instagram.com",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.icon}>
        <path
          fill="currentColor"
          d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5A5.5 5.5 0 1 1 8.5 13 5.5 5.5 0 0 1 12 7.5Zm0 2A3.5 3.5 0 1 0 15.5 13 3.5 3.5 0 0 0 12 9.5ZM17.8 6.3a1.2 1.2 0 1 1-1.2 1.2 1.2 1.2 0 0 1 1.2-1.2Z"
        />
      </svg>
    ),
  },
  {
    label: "Add on Snapchat",
    href: "https://snapchat.com",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.icon}>
        <path
          fill="currentColor"
          d="M12.2 2C9.9 2 8 4 8 6.4c0 .4 0 .8.1 1.2-1.1.2-2.1.7-2.9 1.4-.6.6-.9 1.4-.8 2.2.1 1.1 1 2 2.2 2.2.2 2.1 2 3.8 4.2 3.8h.3c2.3 0 4.1-1.7 4.3-3.9 1.1-.2 2-1.1 2.1-2.2.1-.8-.2-1.6-.8-2.2-.8-.7-1.8-1.2-2.9-1.4.1-.4.1-.8.1-1.2C16.4 4 14.5 2 12.2 2Zm-1.1 14.3h1.8c.3 0 .6.2.7.5.1.4-.1.8-.5 1-1.1.6-2.4.6-3.5 0-.4-.2-.6-.6-.5-1 .1-.3.4-.5.7-.5h.8Z"
        />
      </svg>
    ),
  },
];

export function SocialFloating() {
  return (
    <div className={styles.wrap} aria-label="Quick chat links">
      {ITEMS.map((item) => (
        <a
          key={item.href}
          className={styles.link}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.label}
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
}
