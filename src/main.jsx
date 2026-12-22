import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/funnel-display';
import '@fontsource-variable/funnel-sans';
import './style.css';
import { chapters, hero, person, projects } from './content.js';
import { createDots } from './dots.js';
import { gradeCell } from './grade.js';

const draft = import.meta.env.DEV || new URLSearchParams(location.search).has('draft');
const shown = chapters.filter((chapter) => draft || chapter.body.length);
const nav = [['projects', 'Projects'], ...shown.map(({ id, nav }) => [id, nav]), ['contact', 'Contact']];

function Missing({ children }) {
  return draft && children ? <p className="missing">Draft note, not public. Still needed: {children}.</p> : null;
}

function Chapter({ chapter }) {
  return (
    <section id={chapter.id} data-chapter={chapter.id}>
      <div className="text">
        <h2>{chapter.title}</h2>
        {chapter.body.map((line) => <p key={line}>{line}</p>)}
        {chapter.jobs?.map((job) => (
          <article className="job" key={job.place}>
            {job.group && <p className="group">{job.group}</p>}
            <h3>{job.place}</h3>
            <p className="role">{[job.role, job.when].filter(Boolean).join(', ')}</p>
            <p>{job.did}</p>
          </article>
        ))}
        <Missing>{chapter.missing}</Missing>
      </div>
    </section>
  );
}

function Slider({ label, value, unit, onChange, ...range }) {
  return (
    <label className="slider">
      <span>{label}</span>
      <span className="value" aria-hidden="true">{value}{unit}</span>
      <input type="range" value={value} aria-label={label} aria-valuetext={`${value}${unit}`} onChange={(e) => onChange(Number(e.target.value))} {...range} />
    </label>
  );
}

function CellSort({ onHealth }) {
  const [cell, setCell] = useState({ health: 84, temperature: 25, voltage: 3.6, swollen: false });
  const set = (key) => (value) => setCell((old) => ({ ...old, [key]: value }));
  const result = gradeCell(cell);
  useEffect(() => onHealth(cell.health), [cell.health, onHealth]);

  return (
    <article className="cellsort">
      <h3>CellSort AI</h3>
      <p>
        Should a used battery cell be reused, repurposed or recycled? A full test takes hours. My model estimates a
        cell’s health from about two minutes of readings. On batteries it had never seen, it picked the right grade
        77% of the time, and called a worn-out cell reusable 4 times in 1,053.
      </p>
      <div className="bench">
        <Slider label="Health" unit="%" min="40" max="100" value={cell.health} onChange={set('health')} />
        <Slider label="Temperature" unit=" °C" min="0" max="60" value={cell.temperature} onChange={set('temperature')} />
        <Slider label="Voltage" unit=" V" min="2" max="4.2" step="0.1" value={cell.voltage} onChange={set('voltage')} />
        <label className="check">
          <input type="checkbox" checked={cell.swollen} onChange={(e) => set('swollen')(e.target.checked)} /> The cell is swollen
        </label>
        <p className="result" aria-live="polite">
          <strong>Grade {result.grade}</strong> {result.action}
        </p>
      </div>
      <p className="note">These controls use the project’s grading rules. The live demo runs the trained model.</p>
      <p className="links">
        <a href="https://sankul-dev.github.io/cellsort-ai/">Run the live demo</a>
        <a href="https://github.com/sankul-dev/cellsort-ai">Read the code</a>
      </p>
    </article>
  );
}

function App() {
  const canvas = useRef(null);
  const dots = useRef(null);
  const state = useRef({ chapter: 'hero', reading: false, health: 84 }).current;
  const [active, setActive] = useState('hero');
  const onHealth = useRef((health) => {
    state.health = health;
    dots.current?.refresh();
  }).current;

  useEffect(() => {
    let stopped = false;
    const sections = [...document.querySelectorAll('[data-chapter]')];

    function follow() {
      const middle = innerHeight * 0.55;
      const current = sections.findLast((s) => s.getBoundingClientRect().top <= middle) ?? sections[0];
      state.chapter = current.dataset.chapter;
      state.reading = current.querySelector('.text').getBoundingClientRect().top < innerHeight * 0.42;
      document.documentElement.dataset.theme = state.chapter;
      setActive(state.chapter);
      dots.current?.refresh();
    }

    // The word shapes are sampled from the display font, so wait for it.
    document.fonts.load('800 1em "Funnel Display Variable"').finally(() => {
      if (!stopped) dots.current = createDots(canvas.current, state);
    });
    follow();
    addEventListener('scroll', follow, { passive: true });
    addEventListener('resize', follow);
    return () => {
      stopped = true;
      dots.current?.stop();
      removeEventListener('scroll', follow);
      removeEventListener('resize', follow);
    };
  }, [state]);

  useEffect(() => {
    const menu = document.querySelector('nav');
    const link = menu.querySelector('[aria-current]');
    menu.scrollTo({ left: link ? link.offsetLeft - (menu.clientWidth - link.offsetWidth) / 2 : 0 });
  }, [active]);

  return (
    <>
      <canvas ref={canvas} aria-hidden="true" />
      <header>
        <a className="home" href="#hero">Sankul Dwivedi</a>
        <nav aria-label="Chapters">
          {nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{label}</a>
          ))}
        </nav>
      </header>
      <main>
        <section id="hero" data-chapter="hero">
          <div className="text">
            <h1>{hero.title}</h1>
            <p>{hero.body}</p>
            <p><a className="resume" href="/Sankul-Dwivedi-Resume.pdf" download>Download my resume (PDF)</a></p>
          </div>
        </section>
        <section id="projects" data-chapter="projects">
          <div className="text">
            <h2>Things I’ve built</h2>
            <CellSort onHealth={onHealth} />
            {projects.map((project) => (
              <article className="project" key={project.name}>
                <h3>{project.name}</h3>
                <p>{project.what}</p>
                <p className="role">{project.made}</p>
                <p className="links">{project.links.map(([label, url]) => <a key={url} href={url}>{label}</a>)}</p>
              </article>
            ))}
          </div>
        </section>
        {shown.map((chapter) => <Chapter key={chapter.id} chapter={chapter} />)}
        <section id="contact" data-chapter="contact">
          <div className="text">
            <h2>The next chapter could be with you</h2>
            <p>I’m looking for a full-time role in software, data or AI alongside my M.Tech. If you’re hiring, I’d like to hear about it.</p>
            <p><a className="mail" href={`mailto:${person.email}`}>{person.email}</a></p>
            <p><a className="resume" href="/Sankul-Dwivedi-Resume.pdf" download>Download my resume (PDF)</a></p>
            <p className="links">
              <a href={person.linkedin}>LinkedIn</a>
              <a href={person.github}>GitHub</a>
            </p>
          </div>
        </section>
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
