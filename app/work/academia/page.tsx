import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowDownToLine, ArrowLeft } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Footer } from '@/components/Footer';
import { Reveal } from '@/components/Reveal';
import { TierDiagram } from '@/components/TierDiagram';

const SUMMARY =
  'What happens between a student’s phone, the server and the database when a class sits a test on Akrivis Academia, one arrow for each call.';

export const metadata: Metadata = {
  title: 'Akrivis Academia: three-tier architecture · Ameh Matthew Oche',
  description: SUMMARY,
  alternates: { canonical: '/work/academia' },
  openGraph: {
    title: 'Akrivis Academia: three-tier architecture',
    description: SUMMARY,
    type: 'article',
    url: '/work/academia',
    images: [{ url: '/work/academia/academia-three-tier.png', alt: 'Three columns, client, server and data store, joined by labelled arrows.' }],
  },
};

export default function AcademiaArchitecture() {
  return (
    <>
      <nav className="nav scrolled" aria-label="Architecture">
        <div className="container nav-inner">
          <Link href="/#ventures" className="cs-back">
            <ArrowLeft aria-hidden="true" /> All work
          </Link>
          <div className="nav-right">
            <ThemeToggle />
          </div>
        </div>
      </nav>

      <main id="top" className="cs">
        <div className="container">
          <Reveal as="header" className="cs-hero tiers-hero">
            <h1 className="display">
              Akrivis Academia <span className="italic">in three tiers</span>
            </h1>
            <p className="lede">{SUMMARY}</p>
          </Reveal>

          <TierDiagram />

          <div className="tiers-foot">
            <p>
              Lecturers use the same three tiers to write questions, set tests and release scores. Google sign-in, Paystack
              for payments and Resend for sign-in emails sit outside the diagram.
            </p>
            <div className="tiers-files">
              <a className="btn btn-primary" href="/work/academia/academia-three-tier.png" download>
                <ArrowDownToLine aria-hidden="true" /> Picture
              </a>
              <a className="btn btn-ghost" href="/work/academia/academia-three-tier.drawio" download>
                <ArrowDownToLine aria-hidden="true" /> draw.io file
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
