import { useEffect, useRef, useState } from "react";
import { useGameStore } from "../store.js";
import { getDict } from "../i18n/index.js";
import LocaleSwitch from "./LocaleSwitch.jsx";
import "./page.css";

// Page-mode portfolio. Desktop and mobile share one DOM; page.css switches
// layout at 900px. All copy comes from the active locale dictionary.
//
// Motion is progressive: content renders visible by default, and only once
// this component mounts does `.pp-js` opt elements into their entrances, so a
// failed script never hides the page. Scroll-linked values (hero tilt,
// timeline fill) are written as CSS custom properties from one rAF-throttled
// scroll handler on the scroll container.

const SECTION_IDS = ["work", "log", "stack", "contact"];

export default function PagePortfolio() {
  const rootRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const closeMenu = () => setMenuOpen(false);

  const locale = useGameStore((s) => s.locale);
  const t = getDict(locale);
  const { profile, hero, stats, projects, experience, stackGroups, contact } = t;
  const { sections, ui } = t;
  const featured = projects[0];

  usePageMotion(rootRef, setActive);

  return (
    <main className="pp" ref={rootRef}>
      <header className="pp-header">
        <div className="pp-header-in">
          <a href="#top" className="pp-brand" onClick={closeMenu}>
            <img className="pp-brand-logo" src="/apple-touch-icon.png" alt="" />
            <span>{profile.name}</span>
          </a>

          <nav className="pp-nav" aria-label={ui.sectionsAria}>
            {SECTION_IDS.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className={active === id ? "is-active" : undefined}
                aria-current={active === id ? "location" : undefined}
              >
                {sections[id]}
              </a>
            ))}
          </nav>

          <div className="pp-header-end">
            {profile.available && (
              <span className="pp-status">
                <i aria-hidden="true" />
                <span>
                  {ui.available}
                  <span className="pp-status-rest">{ui.availableRest}</span>
                </span>
              </span>
            )}
            <LocaleSwitch />
            <button
              type="button"
              className="pp-menu-btn"
              aria-label={ui.openMenu}
              aria-expanded={menuOpen}
              aria-controls="pp-menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        <nav
          id="pp-menu"
          className={`pp-menu${menuOpen ? " is-open" : ""}`}
          aria-label={ui.sectionsAria}
        >
          {SECTION_IDS.map((id) => (
            <a key={id} href={`#${id}`} onClick={closeMenu} tabIndex={menuOpen ? 0 : -1}>
              {sections[id]}
              <IconArrowRight />
            </a>
          ))}
        </nav>
      </header>

      {/* ---------- HERO ---------- */}
      <section className="pp-hero" id="top">
        <div className="pp-hero-glow" aria-hidden="true" />
        <div className="pp-hero-grid" aria-hidden="true" />

        <div className="pp-hero-copy">
          <h1 className="pp-headline">
            <SplitWords text={hero.headline} />
          </h1>
          <p className="pp-lede">{hero.body}</p>
          <div className="pp-cta">
            <a className="pp-btn pp-btn-primary" href="#work">
              <span>{ui.viewWork}</span>
              <IconArrowRight />
            </a>
            <a
              className="pp-btn pp-btn-ghost"
              href={profile.cvUrl}
              target="_blank"
              rel="noreferrer"
            >
              <span>{ui.downloadCv}</span>
              <IconDownload />
            </a>
          </div>
          <ul className="pp-facts">
            <li>
              {profile.role} · {profile.location}
            </li>
            {stats.map((s) => (
              <li key={s.label}>
                <strong>{s.value}</strong> {s.label}
              </li>
            ))}
          </ul>
        </div>

        <a
          className="pp-hero-stage"
          href={featured.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`${featured.name} — ${featured.hrefLabel}`}
        >
          <div className="pp-hero-window">
            <WindowBar href={featured.href} />
            <img
              src={featured.image}
              alt={`${featured.name} — ${ui.screenshot}`}
              fetchPriority="high"
            />
          </div>
        </a>
      </section>

      <div className="pp-wrap">
        {/* ---------- WORK ---------- */}
        <section className="pp-sec" id="work">
          <div className="pp-sec-head" data-reveal>
            <h2 className="pp-h2">{ui.selectedProjects}</h2>
            <p className="pp-sub">{ui.workSub}</p>
          </div>

          <div className="pp-projects">
            {projects.map((p, i) => (
              <a
                className={`pp-project pp-spot${i % 2 ? " is-flip" : ""}`}
                key={p.id}
                data-id={p.id}
                href={p.href}
                target="_blank"
                rel="noreferrer"
                data-reveal
              >
                <div className="pp-project-media">
                  <div className="pp-window">
                    <WindowBar href={p.href} />
                    <div className="pp-window-shot">
                      <img src={p.image} alt={`${p.name} — ${ui.screenshot}`} loading="lazy" />
                    </div>
                  </div>
                </div>
                <div className="pp-project-body">
                  <div className="pp-project-head">
                    <h3 className="pp-project-title">{p.name}</h3>
                    <span className="pp-badge">{p.badge}</span>
                  </div>
                  <p className="pp-project-desc">{p.description}</p>
                  <ul className="pp-tags">
                    {p.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <span className="pp-project-go">
                    {p.hrefLabel}
                    <span className="pp-host">{hostOf(p.href)}</span>
                    <IconUpRight />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* ---------- EXPERIENCE ---------- */}
        <section className="pp-sec" id="log">
          <div className="pp-sec-head" data-reveal>
            <h2 className="pp-h2">{ui.workExperience}</h2>
          </div>

          <div className="pp-tl">
            <span className="pp-tl-rail" aria-hidden="true">
              <span className="pp-tl-fill" />
            </span>
            <ol className="pp-tl-list">
            {experience.map((x) => (
              <li className="pp-tl-item" key={x.id} data-reveal>
                <span className="pp-tl-node" aria-hidden="true" />
                <div className="pp-tl-date">
                  <time>{x.period[0]}</time>
                  {x.period[1] && (
                    <>
                      <span aria-hidden="true"> — </span>
                      <time>{x.period[1]}</time>
                    </>
                  )}
                </div>
                <article className="pp-tl-card pp-spot">
                  <div className="pp-tl-head">
                    <div>
                      <h3 className="pp-tl-role">{x.role}</h3>
                      <a
                        className="pp-tl-company"
                        href={x.companyUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {x.company}
                        <IconUpRight />
                      </a>
                    </div>
                    {x.image && (
                      <div className="pp-tl-thumb">
                        <img src={x.image} alt={`${x.company} — ${ui.screenshot}`} loading="lazy" />
                      </div>
                    )}
                  </div>
                  <p className="pp-tl-desc">{x.description}</p>
                  <p className="pp-tl-ach">
                    <IconSpark />
                    <span>{x.achievement}</span>
                  </p>
                  <ul className="pp-tags">
                    {x.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
            </ol>
          </div>
        </section>

        {/* ---------- STACK ---------- */}
        <section className="pp-sec" id="stack">
          <div className="pp-sec-head" data-reveal>
            <h2 className="pp-h2">{sections.stack}</h2>
          </div>
          <div className="pp-stack">
            {stackGroups.map((g) => (
              <div className="pp-stack-row" key={g.title} data-reveal>
                <h3 className="pp-stack-title">{g.title}</h3>
                <ul className="pp-chips">
                  {g.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- CONTACT ---------- */}
        <section className="pp-sec pp-contact" id="contact">
          <div className="pp-contact-panel" data-reveal>
            <div className="pp-contact-glow" aria-hidden="true" />
            <h2 className="pp-contact-h">{contact.heading}</h2>
            <p className="pp-contact-body">{contact.body}</p>
            <div className="pp-contact-links">
              {profile.links.map((l) => (
                <a
                  className="pp-contact-link pp-spot"
                  key={l.label}
                  href={l.href}
                  {...(l.href.startsWith("http")
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                >
                  <span className="pp-contact-ico">{linkIcon(l.label)}</span>
                  <span className="pp-contact-text">
                    <span className="pp-contact-label">{l.label}</span>
                    <span className="pp-contact-handle">{l.handle}</span>
                  </span>
                  <IconUpRight />
                </a>
              ))}
            </div>
          </div>
        </section>

        <footer className="pp-footer">
          <span>
            {profile.name} — {profile.role}
          </span>
          <span>
            {ui.footerTagline} · {new Date().getFullYear()}
          </span>
        </footer>
      </div>
    </main>
  );
}

/* ---------------- motion ---------------- */

// One effect owns every page-level motion hook: entrance opt-in, scroll-linked
// custom properties, cursor spotlight, and the active-section indicator.
function usePageMotion(rootRef, setActive) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.classList.add("pp-js");

    // Entrances: reveal once, the first time an element enters the viewport.
    const revealIO = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            revealIO.unobserve(e.target);
          }
        }
      },
      { root, rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );
    root.querySelectorAll("[data-reveal]").forEach((el) => revealIO.observe(el));

    // Active section for the header nav.
    const sectionIO = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { root, rootMargin: "-45% 0px -50% 0px" },
    );
    SECTION_IDS.forEach((id) => {
      const el = root.querySelector(`#${id}`);
      if (el) sectionIO.observe(el);
    });

    // Scroll-linked values: hero stage tilt (0 → 1 over the first viewport),
    // header state, and how far the experience timeline has been read.
    const timeline = root.querySelector(".pp-tl");
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = root.scrollTop;
      const vh = root.clientHeight;
      root.style.setProperty("--hero-p", Math.min(1, y / (vh * 0.7)).toFixed(4));
      root.classList.toggle("is-scrolled", y > 8);
      if (y < 8) setActive("");
      if (timeline) {
        const r = timeline.getBoundingClientRect();
        const p = (vh * 0.6 - r.top) / r.height;
        timeline.style.setProperty("--tl-p", Math.max(0, Math.min(1, p)).toFixed(4));
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    root.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    // Cursor spotlight on interactive panels (fine pointers only).
    const onMove = (e) => {
      const el = e.target.closest?.(".pp-spot");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (fine) root.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      revealIO.disconnect();
      sectionIO.disconnect();
      root.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (fine) root.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [rootRef, setActive]);
}

/* ---------------- helpers ---------------- */

const hostOf = (href) => {
  try {
    return new URL(href).host.replace(/^www\./, "");
  } catch {
    return href;
  }
};

// Splits the headline into words so each can blur in on its own beat. The
// words stay real text in one heading, so screen readers read one sentence.
function SplitWords({ text }) {
  return text.split(" ").map((word, i, all) => (
    <span className="pp-word" style={{ "--i": i }} key={`${word}-${i}`}>
      {word}
      {i < all.length - 1 ? " " : ""}
    </span>
  ));
}

function WindowBar({ href }) {
  return (
    <div className="pp-window-bar" aria-hidden="true">
      <span className="pp-window-url">
        <IconLock />
        {hostOf(href)}
      </span>
    </div>
  );
}

function linkIcon(label) {
  const key = label.toLowerCase();
  if (key.includes("github")) return <IconGithub />;
  if (key.includes("linkedin")) return <IconLinkedin />;
  return <IconMail />;
}

/* ---------------- icons ---------------- */

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

function IconArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
function IconDownload() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
      <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
    </svg>
  );
}
function IconUpRight() {
  return (
    <svg className="pp-ico-up" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}
function IconLock() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" aria-hidden="true" {...stroke} strokeWidth={2}>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 018 0v3" />
    </svg>
  );
}
function IconSpark() {
  return (
    <svg className="pp-ico-spark" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.5 2.5M15.2 15.2l2.5 2.5M6.3 17.7l2.5-2.5M15.2 8.8l2.5-2.5" />
    </svg>
  );
}
function IconMail() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3.5 6.5L12 13l8.5-6.5" />
    </svg>
  );
}
function IconGithub() {
  return (
    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}
function IconLinkedin() {
  return (
    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}
