// src/components/DevTerminal.jsx
// An interactive terminal: visitors type commands to explore the CV.
import { useEffect, useRef, useState } from 'react';
import { PROFILE, SKILL_GROUPS, EXPERIENCE, PROJECTS, CERTIFICATIONS, EDUCATION } from '../data/profile';
import { scrollToSection, useInView, assetUrl } from '../lib/interactive';
import './DevTerminal.css';

const COMMANDS = ['help', 'whoami', 'skills', 'experience', 'projects', 'education', 'certs', 'contact', 'resume', 'goto', 'clear'];

// Auto-played on first view: a "search" that finds Sanjay.
const INTRO_QUERY = 'find a frontend lead who ships web + mobile';
const INTRO_RESULT = [
  `● Found 1 match: ${PROFILE.name}`,
  '├ 8+ yrs · React · Next.js · TypeScript · Flutter',
  '├ Shared component library → 2x faster delivery',
  '├ Web performance → 80% faster',
  '└ Mentors a team of 10 developers',
  '✓ Available — type "resume" to download the CV, or "help".',
];

function downloadResume() {
  const a = document.createElement('a');
  a.href = assetUrl(PROFILE.resume);
  a.download = PROFILE.resumeFileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function run(raw) {
  const [cmd, ...args] = raw.trim().split(/\s+/);
  switch ((cmd || '').toLowerCase()) {
    case '':
      return [];
    case 'help':
      return [
        'available commands:',
        '  whoami      short intro',
        '  skills      tech stack by group',
        '  experience  roles and dates',
        '  projects    things I have built',
        '  education   degrees and diplomas',
        '  certs       certifications',
        '  contact     how to reach me',
        '  resume      download my CV (PDF)',
        '  goto <id>   scroll to home | services | about | experience | skills | projects | contact',
        '  clear       clear the screen',
      ];
    case 'whoami':
      return [`${PROFILE.name} — ${PROFILE.headline}`, `${PROFILE.location}`, PROFILE.summary[0]];
    case 'skills':
      return SKILL_GROUPS.map((g) => `${g.label.padEnd(22)} ${g.items.map((i) => i.name).join(', ')}`);
    case 'experience':
    case 'exp':
      return EXPERIENCE.map((e) => `${e.period.padEnd(22)} ${e.role} @ ${e.company}`);
    case 'projects':
      return PROJECTS.map((p) => `• ${p.name} [${p.category}]`);
    case 'education':
      return EDUCATION.map((e) => `${e.period}  ${e.title}, ${e.org}`);
    case 'certs':
      return CERTIFICATIONS.map((c) => `${c.year}  ${c.name} (${c.issuer})`);
    case 'contact':
      return [`email     ${PROFILE.email}`, `phone     ${PROFILE.phone}`, `linkedin  ${PROFILE.linkedin}`];
    case 'resume':
    case 'cv':
      downloadResume();
      return [`↓ downloading ${PROFILE.resumeFileName}…`];
    case 'goto': {
      const id = (args[0] || '').toLowerCase();
      return scrollToSection(id) ? [`→ scrolling to #${id}`] : [`goto: unknown section "${id}"`];
    }
    case 'sudo':
      return ['nice try 😄 — permission granted to hire me though.'];
    default:
      return [`command not found: ${cmd}. type "help"`];
  }
}

export default function DevTerminal() {
  const [history, setHistory] = useState([]);
  const [introDone, setIntroDone] = useState(false);
  const [viewRef, inView] = useInView({ threshold: 0.4 });
  const [input, setInput] = useState('');
  const [past, setPast] = useState([]);
  const [cursor, setCursor] = useState(-1);
  const bodyRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [history, input]);

  // Type the intro query, then reveal the result lines one by one.
  useEffect(() => {
    if (!inView || introDone) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const timers = [];
    const at = (ms, fn) => timers.push(setTimeout(fn, reduce ? 0 : ms));
    let t = 300;
    for (let i = 1; i <= INTRO_QUERY.length; i++) {
      at(t, () => setInput(INTRO_QUERY.slice(0, i)));
      t += 38;
    }
    at(t + 250, () => {
      setInput('');
      setHistory([{ type: 'in', text: INTRO_QUERY }]);
    });
    t += 500;
    INTRO_RESULT.forEach((line, i) => {
      at(t + i * 260, () => setHistory((h) => [...h, { type: i === 0 ? 'hit' : 'out', text: line }]));
    });
    at(t + INTRO_RESULT.length * 260, () => setIntroDone(true));
    return () => timers.forEach(clearTimeout);
  }, [inView, introDone]);

  // Any interaction skips the intro straight to its final state.
  function skipIntro() {
    if (introDone) return;
    setIntroDone(true);
    setInput('');
    setHistory([
      { type: 'in', text: INTRO_QUERY },
      ...INTRO_RESULT.map((text, i) => ({ type: i === 0 ? 'hit' : 'out', text })),
    ]);
  }

  function execute(raw) {
    skipIntro();
    const cmd = raw.trim();
    if (cmd.toLowerCase() === 'clear') {
      setHistory([]);
    } else {
      setHistory((h) => [
        ...h,
        { type: 'in', text: cmd },
        ...run(cmd).map((text) => ({ type: 'out', text })),
      ]);
    }
    if (cmd) setPast((p) => [...p, cmd]);
    setCursor(-1);
    setInput('');
  }

  function onKeyDown(e) {
    if (!introDone && ['Enter', 'Tab', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
      e.preventDefault();
      skipIntro();
      return;
    }
    if (e.key === 'Enter') {
      execute(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!past.length) return;
      const next = cursor < 0 ? past.length - 1 : Math.max(0, cursor - 1);
      setCursor(next);
      setInput(past[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (cursor < 0) return;
      const next = cursor + 1;
      if (next >= past.length) {
        setCursor(-1);
        setInput('');
      } else {
        setCursor(next);
        setInput(past[next]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const match = COMMANDS.find((c) => c.startsWith(input.toLowerCase()));
      if (input && match) setInput(match);
    }
  }

  return (
    <div
      className="term"
      ref={viewRef}
      onClick={() => {
        skipIntro();
        inputRef.current?.focus({ preventScroll: true });
      }}
    >
      <div className="term__bar">
        <span className="term__dot term__dot--red" />
        <span className="term__dot term__dot--amber" />
        <span className="term__dot term__dot--green" />
        <span className="term__title">sanjay@portfolio: ~</span>
      </div>
      <div className="term__body" ref={bodyRef} aria-live="polite">
        {history.map((line, i) => (
          <div key={i} className={`term__line term__line--${line.type}`}>
            {line.type === 'in' && <span className="term__prompt">❯</span>}
            {line.text}
          </div>
        ))}
        <label className="term__input-row">
          <span className="term__prompt">❯</span>
          <input
            ref={inputRef}
            className="term__input"
            value={input}
            onChange={(e) => {
              if (!introDone) {
                // Drop the half-typed intro text; keep only what the visitor typed.
                skipIntro();
                setInput(e.nativeEvent.data || '');
                return;
              }
              setInput(e.target.value);
            }}
            onKeyDown={onKeyDown}
            spellCheck={false}
            autoComplete="off"
            aria-label="Terminal command"
            placeholder="type a command…"
          />
        </label>
      </div>
      <div className="term__chips">
        {['whoami', 'skills', 'experience', 'projects', 'resume'].map((c) => (
          <button
            key={c}
            type="button"
            className="term__chip"
            onClick={(e) => {
              e.stopPropagation();
              execute(c);
            }}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
