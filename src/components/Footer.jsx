// src/components/Footer.jsx
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { PROFILE, SECTIONS } from "../data/profile";
import { scrollToSection } from "../lib/interactive";
import ResumeLink from "./ResumeLink";
import "./Footer.css";

const CONTACTS = [
  { label: 'Email', value: PROFILE.email, href: `mailto:${PROFILE.email}`, copy: PROFILE.email },
  { label: 'Phone', value: PROFILE.phone, href: `tel:${PROFILE.phone.replace(/\s/g, '')}`, copy: PROFILE.phone },
  { label: 'Location', value: 'Kolkata, India' },
];

const SOCIALS = [
  { label: 'LinkedIn', href: PROFILE.linkedin, short: 'in' },
  { label: 'GitHub', href: PROFILE.github, short: 'gh' },
  { label: 'Email', href: `mailto:${PROFILE.email}`, short: '@' },
];

export default function Footer() {
  const [copied, setCopied] = useState(null);
  const [showTop, setShowTop] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  async function copy(label, text) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      setTimeout(() => setCopied((c) => (c === label ? null : c)), 1800);
    } catch {
      setCopied(null);
    }
  }

  function goTo(id) {
    if (location.pathname === '/') scrollToSection(id);
    else navigate('/', { state: { scrollTo: id } });
  }

  return (
    <footer className="footer" id="contact">
      <div className="footer__card">
        <div className="footer__top">
          <h2 className="footer__title">Let's Connect there</h2>
          <div className="footer__top-actions">
          <ResumeLink className="btn btn--lg footer__cv" label="Download resume" />
          <a href={`mailto:${PROFILE.email}`} className="btn btn--primary btn--lg footer__hire">
            Hire me
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          </div>
        </div>

        <div className="footer__grid">
          <div className="footer__brand-col">
            <div className="footer__brand">
              <span className="footer__mark">SN</span>
              <span>SANJAY NANDI</span>
            </div>
            <p className="footer__about">
              Senior Lead UI/UX and Frontend Technical Lead. Open to frontend leadership roles
              and freelance projects — the fastest way to reach me is email.
            </p>
            <ul className="footer__socials">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    aria-label={s.label}
                    title={s.label}
                  >
                    {s.short}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Navigation</h3>
            <ul className="footer__nav">
              {SECTIONS.filter((s) => s.id !== 'contact').map((s) => (
                <li key={s.id}>
                  <button type="button" onClick={() => goTo(s.id)}>{s.label}</button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Resources</h3>
            <ul className="footer__nav">
              <li><ResumeLink className="footer__res" label="Download resume" /></li>
              <li><a className="footer__res" href="https://github.com/uieclipse/NimbusEdge" target="_blank" rel="noreferrer">Source code ↗</a></li>
              <li><a className="footer__res" href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></li>
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Contact</h3>
            <ul className="footer__contacts">
              {CONTACTS.map((c) => (
                <li key={c.label}>
                  {c.href ? <a href={c.href}>{c.value}</a> : <span>{c.value}</span>}
                  {c.copy && (
                    <button
                      type="button"
                      className={`footer__copy ${copied === c.label ? 'footer__copy--done' : ''}`}
                      onClick={() => copy(c.label, c.copy)}
                      aria-label={`Copy ${c.label.toLowerCase()}`}
                    >
                      {copied === c.label ? 'Copied ✓' : 'Copy'}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© 2026 Sanjay Nandi. All rights reserved.</span>
          <span>Built with React 19 &amp; Vite</span>
        </div>
      </div>

      <button
        type="button"
        className={`to-top ${showTop ? 'to-top--show' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
      >
        ↑
      </button>
    </footer>
  );
}
