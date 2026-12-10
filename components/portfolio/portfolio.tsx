"use client";

import { IconArrowRight } from "@tabler/icons-react";
import { useRef, useState, type CSSProperties, type FormEvent, type KeyboardEvent } from "react";
import BracketArrow from "@/components/ui/bracket-arrow";
import { CERTIFICATIONS, CONTACT, EDUCATION, EXPERIENCE, NUMBERS, PROJECTS, SKILLS } from "@/lib/resume";
import { Drawing, Mesh } from "./mesh";
import { ICONS, Pixels } from "./pixels";
import s from "./portfolio.module.css";

const MESH = ["Python", "Docker", "Next.js", "PostgreSQL", "Go", "AWS", "FastAPI", "React", "TypeScript"];

// Envelope and ink, newest project first.
const PAPER = [["#ff6600", "#101010"], ["#ccb39f", "#101010"], ["#abc9e1", "#101010"], ["#3a3ad6", "#ffffff"], ["#e9e9e3", "#101010"]];
const LETTERS = PROJECTS.map((p, id) => ({ ...p, icon: ICONS[id] })).reverse();
const tint = (i: number) => ({ "--paper": PAPER[i][0], "--ink": PAPER[i][1] }) as CSSProperties;
const sent = (dates: string) => dates.split(" to ")[0];

export default function Portfolio() {
  const [front, setFront] = useState(0);
  const [picked, setPicked] = useState(0);
  const [moved, setMoved] = useState(false);
  const next = () => {
    setMoved(true);
    setFront((f) => (f + 1) % LETTERS.length);
  };

  return (
    <div className={s.root} id="top">
      <header className={s.header}>
        <a href="#top" className={s.logo} aria-label="Back to top">[KS]</a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#background">Background</a>
          <a href="#skills">Skills</a>
        </nav>
        <a href="#contact" className={s.solid}>Write to me <IconArrowRight size={16} aria-hidden="true" /></a>
      </header>

      <main>
        <section className={s.hero}>
          <Mesh labels={MESH} className={s.mesh} />
          <div className={s.intro}>
            <h1>I build AI products, from screen to server</h1>
            <div>
              <p>Koyiljon Sultonaliev, software engineer in {CONTACT.location}.</p>
              <a href="#work" onClick={() => setPicked(front)} className={s.solid}>Read about {LETTERS[front].name} <IconArrowRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <div className={s.pile} onClick={next}>
            {LETTERS.map((p, i) => {
              const depth = (i - front + LETTERS.length) % LETTERS.length;
              return (
                <div key={p.name} className={s.envelope} data-depth={depth} data-sent={moved && depth === LETTERS.length - 1} style={tint(i)} aria-hidden={depth !== 0}>
                  <div className={s.flap} />
                  <div className={s.slip}><span>open(</span>{`"${p.name}"`}<span>)</span></div>
                  <div className={s.front}>
                    <p className={s.from}>Koyiljon Sultonaliev<br />{CONTACT.location}</p>
                    <Postmark date={sent(p.dates)} />
                    <div className={s.stamp}><Pixels rows={p.icon} /></div>
                    <p className={s.name}>{p.name}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <button type="button" className={s.quiet} onClick={next}>Next letter</button>
        </section>

        <section id="work" className={s.work}>
          <h2>Three projects, three letters</h2>
          <div className={s.reader}>
            <ul>
              {LETTERS.map((p, i) => (
                <li key={p.name} data-open={picked === i}>
                  <h3>
                    <button type="button" aria-expanded={picked === i} aria-controls={`letter-${i}`} onClick={() => setPicked(i)}>
                      {p.name}<span>{p.dates}</span>
                    </button>
                  </h3>
                  <div id={`letter-${i}`} className={s.fold} inert={picked !== i}>
                    <div>
                      {p.points.map((x) => <p key={x}>{x}</p>)}
                      {p.org && <p>Built at {p.org}.</p>}
                      <p className={s.code}>{p.tech.join(", ")}</p>
                      {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className={s.solid}>Visit site <IconArrowRight size={16} aria-hidden="true" /></a>}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className={s.desk} style={tint(picked)} aria-hidden="true">
              <Drawing turn={0.3} tilt={0.9} className={s.drawing} />
              <div key={picked} className={s.opened}>
                <div className={s.flap} />
                <div className={s.sheet}><Pixels rows={LETTERS[picked].icon} /></div>
                <div className={s.front} />
              </div>
            </div>
          </div>
        </section>

        <section className={s.numbers}>
          <h2>The work in numbers</h2>
          <dl>
            {NUMBERS.map(({ value, label }, i) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
                <Seeds {...DOTS[i]} />
              </div>
            ))}
          </dl>
        </section>

        <section id="background" className={s.background}>
          <h2>Background</h2>
          <div className={s.pair}>
            <div className={s.piece}>
              <h3>{EXPERIENCE.role}</h3>
              <p>{EXPERIENCE.type}<br />{EXPERIENCE.org}<br />{EXPERIENCE.location}<br />{EXPERIENCE.dates}</p>
            </div>
            <div className={s.piece}>
              <ul>{EXPERIENCE.points.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
          <div className={`${s.pair} ${s.school}`}>
            <div className={s.piece}><h3>{EDUCATION.degree}</h3></div>
            <div className={s.piece}><p>{EDUCATION.school}<br />{EDUCATION.location}<br />{EDUCATION.dates}</p></div>
          </div>
          <div className={`${s.pair} ${s.certificates}`}>
            <div className={s.piece}><h3>Certifications</h3></div>
            <div className={s.piece}>
              <ul>{CERTIFICATIONS.map((x) => <li key={x.name}>{x.name}<br />{x.from}, {x.date}</li>)}</ul>
            </div>
          </div>
        </section>

        <Skills />
        <Write />
      </main>

      <footer className={s.footer}>
        <a className="group" href={`mailto:${CONTACT.email}`}><BracketArrow /> Contact</a>
        <a className="group" href={CONTACT.github} target="_blank" rel="noopener noreferrer"><BracketArrow /> Github</a>
        <a className="group" href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer"><BracketArrow /> Linkedin</a>
        <p>All Rights Reserved</p>
        <p>&copy; 2026</p>
      </footer>
    </div>
  );
}

function Postmark({ date }: { date: string }) {
  return (
    <svg className={s.postmark} viewBox="0 0 150 80" aria-hidden="true">
      <circle cx="40" cy="40" r="37" />
      <circle cx="40" cy="40" r="30" />
      {[20, 33, 46, 59].map((y) => <path key={y} d={`M80 ${y}q9 -7 18 0t18 0t18 0t14 0`} />)}
      <text x="40" y="37">{CONTACT.city.toUpperCase()}</text>
      <text x="40" y="50">{date}</text>
    </svg>
  );
}

// In NUMBERS order: a dot is 100 instructions, 10 users, 1% of memory (lit is still used), 1 prover.
const DOTS: { count: number; lit?: number }[] = [{ count: 230 }, { count: 450 }, { count: 100, lit: 40 }, { count: 4 }];

/** Dots laid out like seeds in a sunflower. */
function Seeds({ count, lit }: { count: number; lit?: number }) {
  const few = count < 20;
  return (
    <svg viewBox="-50 -50 100 100" className={s.seeds} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const angle = few ? ((i + 0.5) / count) * Math.PI * 2 : i * 2.39996;
        const far = few ? 29 : 47 * Math.sqrt((i + 0.5) / count);
        return (
          <circle
            key={i}
            cx={(Math.cos(angle) * far).toFixed(2)}
            cy={(Math.sin(angle) * far).toFixed(2)}
            r={few ? 17 : (30 / Math.sqrt(count)).toFixed(2)}
            data-tone={lit ? (i < lit ? 0 : 2) : (i * 7 + (i % 13)) % 5}
          />
        );
      })}
    </svg>
  );
}

function Skills() {
  const [tab, setTab] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);
  const onKey = (e: KeyboardEvent) => {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!move) return;
    e.preventDefault();
    const to = (tab + move + SKILLS.length) % SKILLS.length;
    setTab(to);
    (tabs.current?.children[to] as HTMLElement | undefined)?.focus();
  };
  const { group, items } = SKILLS[tab];

  return (
    <section id="skills" className={s.skills}>
      <h2>The tools I write with</h2>
      <div className={s.mat}>
        <div className={s.window}>
          <div ref={tabs} role="tablist" aria-label="Skills" onKeyDown={onKey}>
            {SKILLS.map((x, i) => (
              <button key={x.group} type="button" role="tab" id={`skill-${i}`} aria-selected={tab === i} aria-controls="skill-panel" tabIndex={tab === i ? 0 : -1} onClick={() => setTab(i)}>
                {x.group}
              </button>
            ))}
          </div>
          <div role="tabpanel" id="skill-panel" aria-labelledby={`skill-${tab}`}>
            <p aria-hidden="true"><b>$</b> ls {group.toLowerCase()}</p>
            <ul>{items.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Opens the visitor's own mail app with the letter filled in. Nothing is sent from here. */
function Write() {
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const field = (name: string) => encodeURIComponent(String(data.get(name) ?? ""));
    window.location.href = `mailto:${CONTACT.email}?subject=${field("subject")}&body=${field("body")}`;
  };
  return (
    <section id="contact" className={s.write}>
      <Drawing turn={1.1} tilt={0.5} className={s.drawing} />
      <div>
        <h2>Write back</h2>
        <p>This opens in your mail app, ready to send to <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.</p>
      </div>
      <form onSubmit={onSubmit}>
        <label htmlFor="subject">Subject</label>
        <input id="subject" name="subject" required autoComplete="off" />
        <label htmlFor="body">Message</label>
        <textarea id="body" name="body" rows={5} required />
        <button type="submit" className={s.solid}>Open in mail app <IconArrowRight size={16} aria-hidden="true" /></button>
        <div className={s.stamp} aria-hidden="true"><Pixels rows={LETTERS[0].icon} /></div>
      </form>
    </section>
  );
}
