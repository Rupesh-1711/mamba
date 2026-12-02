"use client";

import { useEffect } from "react";

const REVEAL_SELECTOR = [
  "main section:not(.hero) .section-head",
  "main section:not(.hero) .media",
  "main section:not(.hero) .copy",
  ".cards > li",
  ".masonry > li",
  ".steps > li",
  ".checks > li",
  ".strip > li",
  ".pillars > li",
  ".faq details",
  ".form-card",
  ".map",
  ".footer-grid > *",
].join(", ");

const STAGGER_GROUPS = [
  ".cards",
  ".masonry",
  ".steps",
  ".checks",
  ".strip",
  ".pillars",
  ".faq",
  ".footer-grid",
];

export default function MotionObserver() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
    if (!targets.length) return;

    if (reduced || typeof IntersectionObserver === "undefined") {
      targets.forEach((el) => el.setAttribute("data-revealed", "true"));
      return;
    }

    // Assign subtle staggered delays to sibling items inside grid/list groups
    STAGGER_GROUPS.forEach((groupSel) => {
      document.querySelectorAll(groupSel).forEach((group) => {
        const items = Array.from(group.children).filter((child): child is HTMLElement =>
          child instanceof HTMLElement && targets.includes(child)
        );
        items.forEach((item, idx) => {
          item.style.setProperty("--reveal-delay", `${Math.min(idx, 6) * 75}ms`);
        });
      });
    });

    const reveal = (el: HTMLElement) => {
      el.setAttribute("data-revealed", "true");
    };

    targets.forEach((el) => {
      el.setAttribute("data-reveal", "");
      const rect = el.getBoundingClientRect();
      // Reveal immediately if already within or above the initial viewport
      if (rect.top < window.innerHeight * 0.95) {
        reveal(el);
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target as HTMLElement);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
    );

    targets.forEach((el) => {
      if (el.getAttribute("data-revealed") !== "true") {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
