"use client";

import { useEffect } from "react";

// Fades .reveal elements up as they scroll into view. Mounted once in the root layout;
// a MutationObserver picks up elements added by client-side navigation.
export default function ScrollReveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        let i = 0;
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.style.transitionDelay = `${Math.min(i++, 5) * 90}ms`; // stagger cards that enter together
          el.addEventListener("transitionend", () => (el.style.transitionDelay = ""), { once: true });
          el.classList.remove("reveal-pending");
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    const prepare = () =>
      document.querySelectorAll<HTMLElement>(".reveal:not([data-reveal])").forEach((el) => {
        el.dataset.reveal = "";
        if (el.getBoundingClientRect().top < innerHeight * 0.9) return; // already on screen: leave visible
        el.classList.add("reveal-pending");
        io.observe(el);
      });

    prepare();
    const mo = new MutationObserver(prepare);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
