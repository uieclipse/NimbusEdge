// src/pages/Landing.jsx
import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import DevTerminal from '../components/DevTerminal';
import ResumeLink from '../components/ResumeLink';
import TechIcon from './TechIcon.jsx';
import {
  PROFILE, FACTS, STATS, SKILL_GROUPS, LEADERSHIP, DOMAINS, SERVICES, WHY_HIRE, MARQUEE,
  EXPERIENCE, PROJECTS, PROJECT_FILTERS, EDUCATION, CERTIFICATIONS, CLIENTS, QUICK_BITS, FAQ,
} from '../data/profile';
import {
  scrollToSection, useInView, useCountUp, useTypewriter, spotlight, formatDuration, useClock,
} from '../lib/interactive';
import './Home.css';

const Arrow = ({ className = '' }) => (
  <svg className={`arrow ${className}`} width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** "My <accent>Services</accent>" style two-tone heading. */
function Heading({ pre, accent, post, light = false, center = false }) {
  return (
    <h2 className={`h2 ${light ? 'h2--light' : ''} ${center ? 'h2--center' : ''}`} data-anim="fade-up">
      {pre && <>{pre} </>}
      <span className="accent">{accent}</span>
      {post && <> {post}</>}
    </h2>
  );
}

/* ---------------- Hero ---------------- */
function Availability() {
  const time = useClock(PROFILE.timezone);
  return (
    <div className="avail">
      <span className="avail__status">
        <span className="avail__dot" aria-hidden="true" />
        {PROFILE.available ? 'Available for new roles & projects' : 'Currently busy'}
      </span>
      <span className="avail__meta">
        Kolkata, India · <time>{time}</time> {PROFILE.timezoneLabel.split(' ')[0]}
      </span>
    </div>
  );
}

function Hero() {
  const role = useTypewriter(PROFILE.roles);
  const [photoOk, setPhotoOk] = useState(true);
  const photoSrc = `${import.meta.env.BASE_URL}${PROFILE.photo}`;

  return (
    <section className="hero" id="home">
      <div className="hero__inner">
        <aside className="hero__quote">
          <span className="hero__quote-mark" aria-hidden="true">“</span>
          <p>{PROFILE.quote}</p>
          <Availability />
        </aside>

        <div className="hero__center">
          <span className="hello-tag">
            Hello!
            <svg className="hello-tag__spark" width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
              <path d="M4 10 1 4M11 6l1-6M17 11l6-4" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </span>
          <h1 className="hero__title">
            I'm <span className="accent">{PROFILE.firstName}</span>,
            <span className="hero__role">
              <span aria-hidden="true">{role}</span>
              <span className="hero__caret" aria-hidden="true" />
              <span className="sr-only">{PROFILE.headline}</span>
            </span>
          </h1>

          <div className="hero__stage">
            <div className="hero__arc" aria-hidden="true" />
            {photoOk ? (
              <img
                className="hero__photo"
                src={photoSrc}
                alt={PROFILE.name}
                onError={() => setPhotoOk(false)}
              />
            ) : (
              <div className="hero__monogram" aria-hidden="true">
                <span>SN</span>
                <small>{'</>'}</small>
              </div>
            )}
            <div className="hero__ctas">
              <button type="button" className="glass-btn glass-btn--accent" onClick={() => scrollToSection('projects')}>
                Portfolio <Arrow />
              </button>
              <button type="button" className="glass-btn" onClick={() => scrollToSection('contact')}>
                Hire me
              </button>
            </div>
          </div>
          <div className="hero__mobile-extra">
            <Availability />
            <ResumeLink className="btn btn--dark" label="Download resume" />
          </div>
        </div>

        <aside className="hero__exp">
          <div className="hero__badges" aria-hidden="true">
            {['react', 'typescript', 'javascript', 'redux'].map((t) => <span key={t}><TechIcon name={t} /></span>)}
          </div>
          <strong>8+ Years</strong>
          <span>Experience</span>
          <ResumeLink className="btn btn--dark hero__cv" label="Download CV" />
        </aside>
      </div>
    </section>
  );
}

function Clients() {
  return (
    <section className="clients" aria-label="Clients and products">
      <p className="clients__label">Clients and products I've shipped for</p>
      <ul className="clients__list">
        {CLIENTS.map((c) => <li key={c} className="clients__item">{c}</li>)}
      </ul>
    </section>
  );
}

function Marquee() {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <div className="marquee" aria-label="Core skills">
      <div className="marquee__track">
        {items.map((m, i) => (
          <span key={i} className="marquee__item" aria-hidden={i >= MARQUEE.length}>
            {m}
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 0 14.5 9.5 24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5Z" fill="currentColor" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Services (dark, horizontal glass cards) ---------------- */
function Services() {
  const railRef = useRef(null);
  const [page, setPage] = useState(0);

  function onScroll() {
    const el = railRef.current;
    if (!el) return;
    const card = el.firstElementChild?.offsetWidth || 1;
    setPage(Math.round(el.scrollLeft / (card + 20)));
  }

  function go(i) {
    const el = railRef.current;
    const card = el?.children[i];
    if (card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: 'smooth' });
  }

  return (
    <section className="block block--dark" id="services">
      <div className="block__glow" aria-hidden="true" />
      <div className="block__head">
        <Heading pre="My" accent="Services" light />
        <p className="block__lead" data-anim="fade-up">
          From investor dashboards to cross-platform apps and design systems — here's what I lead and build.
        </p>
      </div>

      <div className="services__rail" ref={railRef} onScroll={onScroll}>
        {SERVICES.map((s, i) => (
          <article key={s.title} className="service-card" tabIndex={0}>
            <h3 className="service-card__title">{s.title}</h3>
            <span className="service-card__num">{String(i + 1).padStart(2, '0')}</span>
            <p className="service-card__text">{s.text}</p>
            <dl className="handoff">
              <div><dt>You hand me</dt><dd>{s.hand}</dd></div>
              <span className="handoff__arrow" aria-hidden="true">→</span>
              <div><dt>You get back</dt><dd>{s.get}</dd></div>
            </dl>
            <ul className="service-card__tags">
              {s.tags.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <span className="service-card__go" aria-hidden="true"><Arrow /></span>
          </article>
        ))}
      </div>

      <div className="services__dots" role="group" aria-label="Services pages">
        {SERVICES.map((s, i) => (
          <button
            key={s.title}
            type="button"
            className={`dot ${page === i ? 'dot--active' : ''}`}
            aria-label={`Show ${s.title}`}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </section>
  );
}

/* ---------------- About + terminal + stats ---------------- */
function Stat({ value, suffix, label, start }) {
  const n = useCountUp(value, start);
  return (
    <div className="stat" onMouseMove={spotlight}>
      <span className="stat__value">{n}<span className="accent">{suffix}</span></span>
      <span className="stat__label">{label}</span>
    </div>
  );
}

function About() {
  const [ref, inView] = useInView({ threshold: 0.3 });
  return (
    <section className="section" id="about">
      <div className="about">
        <div className="about__text">
          <Heading pre="About" accent="Me" />
          {PROFILE.summary.map((p, i) => <p key={i} data-anim="fade-up">{p}</p>)}
          <p data-anim="fade-up">
            Earlier projects include portals for Aegon Life, Capgemini, Mahindra Finance and Kotak Education Foundation.
          </p>
          <h3 className="label quick__label" data-anim="fade-up">A few quick bits</h3>
          <ul className="quick" data-anim="fade-up">
            {QUICK_BITS.map((b) => <li key={b}>{b}</li>)}
          </ul>
          <dl className="facts" data-anim="fade-up">
            {FACTS.map((f) => (
              <div key={f.label} className="fact">
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="about__term" data-anim="fade-up" data-delay="100">
          <DevTerminal />
          <p className="hint">Try it — type <code>help</code> or click a command.</p>
        </div>
      </div>

      <div className="stats" ref={ref}>
        {STATS.map((s) => <Stat key={s.label} {...s} start={inView} />)}
      </div>
    </section>
  );
}

/* ---------------- Experience timeline ---------------- */
function Experience() {
  const [open, setOpen] = useState(EXPERIENCE[0].id);
  return (
    <section className="section" id="experience">
      <Heading pre="My" accent="Work Experience" center />
      <p className="lead lead--center" data-anim="fade-up">
        8+ years, including 7 years 5 months at Finlabs India — from Frontend Developer to Senior Lead UI/UX.
      </p>

      <ol className="xp">
        {EXPERIENCE.map((job) => {
          const isOpen = open === job.id;
          return (
            <li key={job.id} className={`xp__row ${isOpen ? 'xp__row--open' : ''}`} data-anim="fade-up">
              <div className="xp__left">
                <h3>{job.company}, <span>{job.location}</span></h3>
                <p>{job.period}</p>
                <span className="xp__dur">{formatDuration(job.start, job.end)}</span>
              </div>
              <div className="xp__mid" aria-hidden="true">
                <span className="xp__dot"><span /></span>
              </div>
              <div className="xp__right">
                <h3>{job.role}</h3>
                <p>{job.intro}</p>
                <button
                  type="button"
                  className="xp__toggle"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : job.id)}
                >
                  {isOpen ? 'Show less' : `Show ${job.points.length} highlights`}
                  <span className={`caret ${isOpen ? 'caret--open' : ''}`}>▾</span>
                </button>
                <div className={`collapse ${isOpen ? 'collapse--open' : ''}`}>
                  <div>
                    <ul className="xp__points">
                      {job.points.map((p, j) => <li key={j}>{p}</li>)}
                    </ul>
                    <ul className="tags">
                      {job.tech.map((t) => <li key={t} className="tag">{t}</li>)}
                    </ul>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      <p className="xp__more" data-anim="fade-up">
        The full version is in my resume. <ResumeLink className="link-btn" label="Download PDF" />
      </p>
    </section>
  );
}

/* ---------------- Skills ---------------- */
function Skills() {
  const [active, setActive] = useState('All');
  const [ref, inView] = useInView({ threshold: 0.15 });
  const groups = active === 'All' ? SKILL_GROUPS : SKILL_GROUPS.filter((g) => g.label === active);

  return (
    <section className="section" id="skills">
      <Heading pre="Skills I" accent="reach for" />
      <div className="chips" role="tablist" aria-label="Skill groups">
        {['All', ...SKILL_GROUPS.map((g) => g.label)].map((label) => (
          <button
            key={label}
            type="button"
            role="tab"
            aria-selected={active === label}
            className={`chip ${active === label ? 'chip--active' : ''}`}
            onClick={() => setActive(label)}
          >
            {label}
          </button>
        ))}
      </div>

      <div ref={ref} className={`skills ${inView ? 'is-in' : ''}`} key={active}>
        {groups.map((group) => (
          <div key={group.label} className="skills__group swap-in">
            <h3 className="label">{group.label}</h3>
            <ul className="skills__list">
              {group.items.map((item, ii) => (
                <li key={item.name} className="skill">
                  <div className="skill__top">
                    <span className="skill__icon"><TechIcon name={item.icon} /></span>
                    <span className="skill__name">{item.name}</span>
                    <span className="skill__level">{item.level}%</span>
                  </div>
                  <div
                    className="skill__track"
                    role="progressbar"
                    aria-label={`${item.name} proficiency`}
                    aria-valuenow={item.level}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <span className="skill__fill" style={{ '--level': `${item.level}%`, animationDelay: `${ii * 70}ms` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="skills__extras" data-anim="fade-up">
        <div>
          <h3 className="label">Leadership</h3>
          <ul className="tags">{LEADERSHIP.map((t) => <li key={t} className="tag">{t}</li>)}</ul>
        </div>
        <div>
          <h3 className="label">Domains</h3>
          <ul className="tags">{DOMAINS.map((t) => <li key={t} className="tag tag--dark">{t}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Why hire me ---------------- */
function WhyHire() {
  const [ref, inView] = useInView({ threshold: 0.3 });
  const years = useCountUp(8, inView);
  const projects = useCountUp(PROJECTS.length, inView);
  return (
    <section className="block block--soft" ref={ref}>
      <div className="why">
        <div className="why__visual" data-anim="fade-up">
          <div className="why__circle" />
          <div className="why__card why__card--a"><strong>80%</strong><span>faster web</span></div>
          <div className="why__card why__card--b"><strong>2x</strong><span>delivery speed</span></div>
          <div className="why__card why__card--c"><strong>10</strong><span>devs mentored</span></div>
          <span className="why__mono">SN</span>
        </div>
        <div className="why__copy">
          <h2 className="h2" data-anim="fade-up">Why <span className="accent">Hire me</span>?</h2>
          <ul className="why__list" data-anim="fade-up">
            {WHY_HIRE.map((w) => <li key={w}>{w}</li>)}
          </ul>
          <div className="why__stats" data-anim="fade-up">
            <div><strong>{years}+</strong><span>Years experience</span></div>
            <div><strong>{projects}</strong><span>Projects shipped</span></div>
          </div>
          <div className="btn-row">
            <button type="button" className="btn btn--outline-dark btn--lg" onClick={() => scrollToSection('contact')}>
              Hire me
            </button>
            <ResumeLink className="btn btn--primary btn--lg" label="Download resume" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Portfolio ---------------- */
const THUMB_COLORS = {
  'Wealth-tech': ['#FD853A', '#FEB273'],
  Insurance: ['#344054', '#667085'],
  Learning: ['#F79009', '#FEC84B'],
  SaaS: ['#171717', '#475467'],
  Personal: ['#E46E24', '#171717'],
};

function ProjectCard({ project }) {
  const [open, setOpen] = useState(false);
  const [c1, c2] = THUMB_COLORS[project.category] || THUMB_COLORS.SaaS;
  const initials = project.name.split(/\s+/).slice(0, 2).map((w) => w[0]).join('');

  return (
    <article className="pcard swap-in">
      <div className="pcard__thumb" style={{ '--c1': c1, '--c2': c2 }}>
        <span className="pcard__initials" aria-hidden="true">{initials}</span>
        <ul className="pcard__stack">
          {project.stack.map((icon) => <li key={icon} title={icon}><TechIcon name={icon} /></li>)}
        </ul>
        {project.featured && <span className="pcard__featured">Featured</span>}
        <div className="pcard__overlay">
          <p>{project.description}</p>
        </div>
      </div>

      <div className="pcard__body">
        <div className="pcard__top">
          <h3>{project.name}</h3>
          <span className="pcard__cat">{project.category}</span>
        </div>
        <div className="pcard__metrics">
          {project.metrics.map((m) => (
            <div key={m.label}>
              <strong>{m.value}</strong>
              <span>{m.label}</span>
            </div>
          ))}
        </div>
        <button type="button" className="xp__toggle" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {open ? 'Hide highlights' : 'Show highlights'}
          <span className={`caret ${open ? 'caret--open' : ''}`}>▾</span>
        </button>
        <div className={`collapse ${open ? 'collapse--open' : ''}`}>
          <div>
            <p className="pcard__desc">{project.description}</p>
            <ul className="pcard__points">
              {project.achievements.map((a, j) => <li key={j}>{a}</li>)}
            </ul>
          </div>
        </div>
        {(project.github || project.demo) && (
          <div className="pcard__links">
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noreferrer" className="btn btn--primary">Live site <Arrow /></a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer" className="btn btn--outline">GitHub</a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

function Projects() {
  const [filter, setFilter] = useState('All');
  const list = filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section className="section" id="projects">
      <div className="split-head">
        <h2 className="h2" data-anim="fade-up">
          Let's have a look at my <span className="accent">Portfolio</span>
        </h2>
        <a href={PROFILE.github} target="_blank" rel="noreferrer" className="btn btn--primary btn--lg">
          See GitHub
        </a>
      </div>
      <div className="chips" role="group" aria-label="Filter projects">
        {PROJECT_FILTERS.map((f) => {
          const count = f === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.category === f).length;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              className={`chip ${filter === f ? 'chip--active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f} <span className="chip__count">{count}</span>
            </button>
          );
        })}
      </div>
      <div className="pgrid" key={filter}>
        {list.map((p) => <ProjectCard key={p.name} project={p} />)}
      </div>
    </section>
  );
}

/* ---------------- Education ---------------- */
function Education() {
  return (
    <section className="section" id="education">
      <Heading pre="Education &" accent="Certifications" />
      <div className="edu">
        <ul className="edu__list" data-anim="fade-up">
          {EDUCATION.map((e) => (
            <li key={e.title} className="edu__card">
              <span className="edu__period">{e.period}</span>
              <h3>{e.title}</h3>
              <p>{e.org} · {e.place}</p>
            </li>
          ))}
        </ul>
        <ul className="edu__list" data-anim="fade-up" data-delay="100">
          {CERTIFICATIONS.map((c) => (
            <li key={c.name} className="edu__card edu__card--cert">
              <span className="edu__badge">{c.year}</span>
              <div>
                <h3>{c.name}</h3>
                <p>{c.issuer}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section" id="faq">
      <div className="faq">
        <div className="faq__intro">
          <h2 className="h2" data-anim="fade-up">Questions people ask <span className="accent">before hiring me</span></h2>
          <p className="lead" data-anim="fade-up">Short answers. Anything else — email me.</p>
          <ResumeLink className="btn btn--outline-dark" label="Download resume" />
        </div>
        <ul className="faq__list">
          {FAQ.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} className={`faq__item ${isOpen ? 'faq__item--open' : ''}`}>
                <button
                  type="button"
                  className="faq__q"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span>{f.q}</span>
                  <span className="faq__icon" aria-hidden="true" />
                </button>
                <div className={`collapse ${isOpen ? 'collapse--open' : ''}`} id={`faq-${i}`}>
                  <div><p className="faq__a">{f.a}</p></div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- CTA ---------------- */
function Cta() {
  const [msg, setMsg] = useState('');
  function send(e) {
    e.preventDefault();
    const subject = encodeURIComponent('Project idea from your portfolio');
    const body = encodeURIComponent(msg);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  }
  return (
    <section className="section cta">
      <h2 className="h2 h2--center" data-anim="fade-up">
        Have an Awesome Project Idea? <span className="accent">Let's Discuss</span>
      </h2>
      <form className="cta__form" onSubmit={send} data-anim="fade-up">
        <span className="cta__icon" aria-hidden="true">✉</span>
        <input
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          placeholder="Tell me about your project…"
          aria-label="Your message"
        />
        <button type="submit" className="btn btn--primary btn--lg">Send</button>
      </form>
      <div className="cta__alt" data-anim="fade-up">
        <span>Prefer the details first?</span>
        <ResumeLink className="btn btn--outline-dark" label="Download resume" />
      </div>
      <ul className="cta__facts" data-anim="fade-up">
        <li><span className="star">✦</span> 8+ Years Experience</li>
        <li><span className="star">✦</span> {PROJECTS.length} Projects Shipped</li>
        <li><span className="star">✦</span> {CERTIFICATIONS.length} Certifications</li>
      </ul>
    </section>
  );
}

export default function Landing() {
  const landingRef = useRef(null);
  const location = useLocation();

  // Scroll-reveal for static [data-anim] elements.
  useEffect(() => {
    const root = landingRef.current;
    if (!root) return;
    const els = root.querySelectorAll('[data-anim]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Navbar on another route can ask us to scroll to a section.
  useEffect(() => {
    const target = location.state?.scrollTo;
    if (target) requestAnimationFrame(() => scrollToSection(target));
  }, [location.state]);

  return (
    <main className="home" ref={landingRef}>
      <Hero />
      <Clients />
      <Marquee />
      <Services />
      <About />
      <Experience />
      <Skills />
      <WhyHire />
      <Projects />
      <Education />
      <Faq />
      <Cta />
    </main>
  );
}
