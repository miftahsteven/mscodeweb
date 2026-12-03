"use client";

import { useEffect } from "react";

const CONTACT_EMAIL = "miftahsteven@gmail.com";

/** Progressive enhancements for the static page markup: sticky nav, mobile menu,
 *  scroll reveal, number counters, and the mailto contact form. */
export default function SiteEffects() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // sticky nav shadow
    const nav = document.querySelector<HTMLElement>(".nav");
    const onScroll = () => nav?.classList.toggle("scrolled", window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    cleanups.push(() => window.removeEventListener("scroll", onScroll));

    // mobile menu
    const toggle = document.querySelector<HTMLButtonElement>(".nav__toggle");
    const menu = document.getElementById("menu");
    if (toggle && menu) {
      const onToggle = () => {
        const open = menu.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
      };
      const onMenuClick = (e: MouseEvent) => {
        if ((e.target as HTMLElement).tagName === "A") {
          menu.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        }
      };
      toggle.addEventListener("click", onToggle);
      menu.addEventListener("click", onMenuClick);
      cleanups.push(() => {
        toggle.removeEventListener("click", onToggle);
        menu.removeEventListener("click", onMenuClick);
      });
    }

    if ("IntersectionObserver" in window && !reduce) {
      // reveal on scroll
      const els = document.querySelectorAll<HTMLElement>(
        ".sec-head,.svc,.method,.tech,.inds,.case,.work,.exp article,.founder__side,.founder__main,.contact__grid>*"
      );
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io.unobserve(e.target);
            }
          }),
        { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
      );
      els.forEach((el) => {
        if (el.getBoundingClientRect().top > window.innerHeight) {
          el.classList.add("reveal");
          io.observe(el);
        }
      });

      // counters
      const co = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            co.unobserve(e.target);
            const el = e.target as HTMLElement;
            const end = Number(el.dataset.count);
            const t0 = performance.now();
            const step = (t: number) => {
              const p = Math.min((t - t0) / 1200, 1);
              el.textContent = String(Math.round(end * (1 - Math.pow(1 - p, 3))));
              if (p < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
          }),
        { threshold: 0.6 }
      );
      document.querySelectorAll("[data-count]").forEach((c) => co.observe(c));
      cleanups.push(() => {
        io.disconnect();
        co.disconnect();
      });
    }

    // contact form -> mailto
    const form = document.getElementById("contact-form") as HTMLFormElement | null;
    if (form) {
      const onSubmit = (e: SubmitEvent) => {
        e.preventDefault();
        const d = new FormData(form);
        const body =
          `Nama: ${d.get("nama")}\nInstansi: ${d.get("org") || "-"}\nEmail: ${d.get("email")}\n\n${d.get("pesan")}`;
        window.location.href =
          `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Konsultasi proyek — MSCODE")}&body=${encodeURIComponent(body)}`;
      };
      form.addEventListener("submit", onSubmit);
      cleanups.push(() => form.removeEventListener("submit", onSubmit));
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
