import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowLeft, ArrowDown } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Footer } from '@/components/Footer';
import { Reveal } from '@/components/Reveal';
import {
  EXPOSR,
  SHOTS,
  PROBLEM,
  JOBS,
  INSIGHT,
  GOALS,
  NON_GOALS,
  METRICS,
  RESEARCH,
  RESEARCH_NOTE,
  TABS,
  DECISIONS,
  FLOW,
  DESIGN_CHANGES,
  RELEASES,
  HOW_I_RAN_IT,
  RESULTS,
  RESULTS_NOTE,
  NEXT,
  SAAS_NOTE,
  LEARNED,
  type Shot,
} from '@/lib/exposr';

export const metadata: Metadata = {
  title: 'Exposr — case study · Ameh Matthew Oche',
  description: EXPOSR.summary,
  alternates: { canonical: '/work/exposr' },
  openGraph: {
    title: 'Exposr — case study',
    description: EXPOSR.summary,
    type: 'article',
    url: '/work/exposr',
    images: [{ url: SHOTS.morning.src, width: SHOTS.morning.width, height: SHOTS.morning.height, alt: SHOTS.morning.alt }],
  },
};

function Section({ num, title, children }: { num: string; title: string; children: ReactNode }) {
  return (
    <Reveal as="section" className="cs-section">
      <div className="cs-label">
        <span className="project-num">{num}</span>
        <h2>{title}</h2>
      </div>
      <div className="cs-body">{children}</div>
    </Reveal>
  );
}

function ShotFigure({ shot }: { shot: Shot }) {
  return (
    <figure className="build-figure cs-figure">
      <div className="shot-scroll" role="region" aria-label="App screens; scroll sideways on small screens" tabIndex={0}>
        <Image src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} sizes="(max-width: 700px) 720px, (max-width: 1200px) 100vw, 1100px" />
      </div>
      <figcaption>{shot.caption}</figcaption>
    </figure>
  );
}

export default function ExposrCaseStudy() {
  return (
    <>
      <nav className="nav scrolled" aria-label="Case study">
        <div className="container nav-inner">
          <Link href="/#exposr" className="cs-back">
            <ArrowLeft aria-hidden="true" /> All work
          </Link>
          <div className="nav-right">
            <ThemeToggle />
          </div>
        </div>
      </nav>

      <main id="top" className="cs">
        <div className="container">
          <Reveal as="header" className="cs-hero">
            <div className="eyebrow">Case study · Personal build · 2026</div>
            <h1 className="display">
              {EXPOSR.name}
              <span className="italic"> — seven AI routines, one app on the home screen.</span>
            </h1>
            <p className="lede">{EXPOSR.summary}</p>
            <dl className="cs-meta">
              {EXPOSR.meta.map((m) => (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  <dd>{m.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal>
            <ShotFigure shot={SHOTS.morning} />
          </Reveal>

          <Section num="01" title="The problem">
            <p className="cs-lead">{PROBLEM.lead}</p>
            <ul className="case-list">
              {PROBLEM.points.map((p) => (
                <li key={p.b}>
                  <b>{p.b}</b> {p.t}
                </li>
              ))}
            </ul>
          </Section>

          <Section num="02" title="User and insight">
            <p>
              The user is one person with several goals at once: me. I’m working towards a remote technical PM role, growing two
              ventures, and holding myself to a written standard of faith and character. I check my phone first thing in the
              morning, often on mobile data.
            </p>
            <div className="cs-rows" role="list">
              {JOBS.map((j) => (
                <div className="cs-row" role="listitem" key={j.job}>
                  <div className="cs-row-title">{j.job}</div>
                  <div className="cs-row-meta">{j.when}</div>
                  <div className="cs-row-text">{j.done}</div>
                </div>
              ))}
            </div>
            <blockquote className="cs-quote">{INSIGHT}</blockquote>
          </Section>

          <Section num="03" title="Goals and success metrics">
            <div className="cs-two">
              <div>
                <h3 className="cs-h3">Goals</h3>
                <ol className="cs-ol">
                  {GOALS.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ol>
              </div>
              <div>
                <h3 className="cs-h3">Non-goals</h3>
                <ul className="case-list">
                  {NON_GOALS.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
              </div>
            </div>
            <h3 className="cs-h3">Success metrics</h3>
            <dl className="cs-metrics">
              {METRICS.map((m) => (
                <div key={m.metric}>
                  <dt>{m.metric}</dt>
                  <dd>{m.target}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section num="04" title="Research">
            <p>
              I studied consumer apps for how people take in information, and productivity tools for how a daily ritual is
              designed. Exposr borrows one proven pattern from each rather than inventing new interactions.
            </p>
            <div className="cs-rows" role="list">
              {RESEARCH.map((r) => (
                <div className="cs-row cs-row-2" role="listitem" key={r.product}>
                  <div className="cs-row-title">{r.product}</div>
                  <div className="cs-row-text">{r.borrow}</div>
                </div>
              ))}
            </div>
            <p>{RESEARCH_NOTE}</p>
          </Section>

          <Section num="05" title="The solution">
            <p>
              Six tabs. Five are modelled on apps people already use without thinking; the sixth, Do, turns what I learned into
              something I did. In-app readers mean nothing ever opens the chat tool.
            </p>
            <div className="cs-rows" role="list">
              {TABS.map((t) => (
                <div className="cs-row" role="listitem" key={t.name}>
                  <div className="cs-row-title">{t.name}</div>
                  <div className="cs-row-meta">Feels like {t.like}</div>
                  <div className="cs-row-text">{t.what}</div>
                </div>
              ))}
            </div>
            <p>
              <b>Every routine feeds the reels.</b> Lesson timestamps become clips, exercises become challenges, story lessons
              return as recall cards, and idea-board next steps become prompts to act. A curator agent adds verified worship,
              scripture, public-domain excerpts and talks each night, weighted by what I save.
            </p>
            <p>
              <b>Every report is re-set natively.</b> A converter strips each report’s HTML down to its meaning (headings, lists,
              tables, links), and the app sets it in its own type. YouTube links become playable cards.
            </p>
            <p>
              <b>Learning has to end in doing.</b> A skill moves from learned to rehearsed, applied and proven. It only counts as
              applied once a real mission is handed in with proof, and as proven once that work produced a result.
            </p>
          </Section>
        </div>

        <div className="container cs-wide">
          <Reveal>
            <ShotFigure shot={SHOTS.reels} />
          </Reveal>
          <Reveal>
            <ShotFigure shot={SHOTS.plan} />
          </Reveal>
          <Reveal>
            <ShotFigure shot={SHOTS.doing} />
          </Reveal>
          <Reveal>
            <ShotFigure shot={SHOTS.desktop} />
          </Reveal>
        </div>

        <div className="container">
          <Section num="06" title="Key decisions and trade-offs">
            <p>The hardest calls were about data access, privacy and cost, not features.</p>
            <div className="cs-decisions">
              {DECISIONS.map((d) => (
                <div className="cs-decision" key={d.decision}>
                  <div className="cs-row-meta">{d.decision}</div>
                  <div className="cs-decision-choice">{d.chose}</div>
                  <p>{d.why}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section num="07" title="Architecture">
            <p>
              A set of scheduled agents keeps one database current, and a server turns it into the phone app. Data flows down to the
              phone each morning; my actions flow back up to the source apps each night.
            </p>
            <ol className="cs-flow" aria-label="Data flow from the AI routines to the phone">
              {FLOW.map((f, i) => (
                <li key={f.name} className={i === FLOW.length - 1 ? 'is-end' : undefined}>
                  <div className="cs-flow-name">{f.name}</div>
                  <div className="cs-flow-note">{f.note}</div>
                  {i < FLOW.length - 1 ? <ArrowDown className="cs-flow-arrow" aria-hidden="true" /> : null}
                </li>
              ))}
            </ol>
            <p className="cs-small">
              The round trip takes one night: a tick on the phone is saved at once, then written back to its source by the next
              sync. Journal and finance data are never copied.
            </p>
          </Section>

          <Section num="08" title="Design">
            <p>
              The first version worked but looked generic: a weak icon, characterless type, a different colour for every kind
              of drop, and a dark mode worse than the light one. I rejected it the same day and redesigned before building
              anything else.
            </p>
            <div className="cs-rows" role="list">
              {DESIGN_CHANGES.map((d) => (
                <div className="cs-row cs-row-2" role="listitem" key={d.problem}>
                  <div className="cs-row-text cs-strike">{d.problem}</div>
                  <div className="cs-row-title">{d.fix}</div>
                </div>
              ))}
            </div>
            <p className="cs-small">
              Held throughout: 48 px tap targets, safe areas on notched phones, reduced motion respected, self-hosted fonts,
              and videos that load only on tap.
            </p>
          </Section>

          <Section num="09" title="Delivery">
            <p>
              Three production releases on 25 November 2026, then four more by 3 December, each driven by what the last one
              missed. I worked AI-native:
              I acted as PM and design lead, and an AI coding agent wrote the code under my direction.
            </p>
            <ol className="cs-timeline">
              {RELEASES.map((r, i) => (
                <li key={r.name}>
                  <div className="cs-row-meta">Release {i + 1}</div>
                  <div className="cs-row-title">{r.name}</div>
                  <p>{r.what}</p>
                  <p className="cs-small">Triggered by: {r.why}</p>
                </li>
              ))}
            </ol>
            <ul className="case-list">
              {HOW_I_RAN_IT.map((h) => (
                <li key={h.b}>
                  <b>{h.b}</b> {h.t}
                </li>
              ))}
            </ul>
          </Section>

          <Section num="10" title="Results so far">
            <p>{RESULTS_NOTE}</p>
            <ul className="case-list">
              {RESULTS.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </Section>

          <Section num="11" title="What’s next">
            <ul className="case-list">
              {NEXT.map((n) => (
                <li key={n.b}>
                  <b>{n.b}</b> {n.t}
                </li>
              ))}
            </ul>
            <p>{SAAS_NOTE}</p>
          </Section>

          <Section num="12" title="What I learned">
            <ul className="case-list">
              {LEARNED.map((l) => (
                <li key={l.b}>
                  <b>{l.b}</b> {l.t}
                </li>
              ))}
            </ul>
          </Section>

          <div className="cs-end">
            <Link href="/#exposr" className="btn btn-primary">
              <ArrowLeft aria-hidden="true" /> Back to all work
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
