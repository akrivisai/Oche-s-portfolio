import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';
import { EXPOSR, SHOTS } from '@/lib/exposr';

export function FeaturedBuild() {
  const shot = SHOTS.morning;
  return (
    <section className="block" id="exposr" aria-label="Featured build: Exposr">
      <div className="container">
        <Reveal as="header" className="section-head">
          <div className="eyebrow">{EXPOSR.eyebrow}</div>
          <h2>
            {EXPOSR.name} <span className="italic">— my AI routines, one tap away.</span>
          </h2>
          <p className="lede">{EXPOSR.summary}</p>
        </Reveal>

        <Reveal>
          <figure className="build-figure">
            <div className="shot-scroll" role="region" aria-label="App screens; scroll sideways on small screens" tabIndex={0}>
              <Image
                src={shot.src}
                width={shot.width}
                height={shot.height}
                alt={shot.alt}
                sizes="(max-width: 700px) 720px, (max-width: 1200px) 100vw, 1100px"
              />
            </div>
          </figure>
        </Reveal>

        <Reveal>
          <dl className="build-stats">
            {EXPOSR.stats.map((s) => (
              <div key={s.label} className="build-stat">
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal className="build-foot">
          <div className="project-tags">
            {EXPOSR.tags.map((t) => (
              <span key={t} className="tag-pill">
                {t}
              </span>
            ))}
          </div>
          <Link href="/work/exposr" className="btn btn-primary">
            Read the case study <ArrowRight aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
