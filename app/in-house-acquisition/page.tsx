import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowDown, ArrowRight, Check, Crosshair, KeyRound, Layers3, SlidersHorizontal } from 'lucide-react';
import styles from './offer.module.css';

const title = 'In-House Client Acquisition for Home Service Companies | RGP';
const description = 'Own your home service company’s AI-enabled client acquisition system. RGP builds and hands it over for $25,000, with ongoing fractional CMO support at $1,500 per month.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/in-house-acquisition' },
  openGraph: { title, description, url: '/in-house-acquisition', siteName: 'Restoration Growth Partners', type: 'website' },
  twitter: { card: 'summary', title, description },
};

const deliverables = [
  { icon: Crosshair, title: 'Campaigns for the jobs you want', copy: 'Define the services, ZIP codes and job types you want to grow. Build the campaigns and landing pages around the work your crews can take on.' },
  { icon: Layers3, title: 'A clear path from inquiry to job', copy: 'Set up lead routing, follow-up and pipeline stages so your sales team knows who owns each inquiry and what happens next.' },
  { icon: KeyRound, title: 'A handoff your team can run', copy: 'Get admin access, campaign assets, reporting and documented workflows. Train your team to use AI for campaign drafts and follow-up copy, then review and publish changes inside accounts you control.' },
];

const ownership = [
  ['Accounts and access', 'Your company holds admin access and controls who can make changes.'],
  ['Campaigns and workflows', 'Your team can edit campaigns, landing pages and follow-up workflows.'],
  ['Pipeline and reporting', 'Track which sources bring qualified inquiries, booked jobs and revenue.'],
  ['Monthly decisions', 'You approve priorities and budget. Your CMO helps your team put the changes into practice.'],
];

const cases = [
  ['Romexterra Restoration', '$8.5M+', 'Revenue generated in 2023 and 2024', 'romexterra-restoration'],
  ['Ercolano Cleaning & Restoration', '$12.5M+', 'Revenue generated in 2023 and 2024', 'ercolano-cleaning-and-restoration'],
  ['Sunshine Restoration', '$500K+', 'Revenue generated in 12 months', 'sunshine-restoration'],
];

const questions = [
  ['Who is this built for?', 'Home service companies with room for more jobs and someone who can own lead follow-up and day-to-day execution. That includes HVAC, plumbing, electrical, roofing, restoration and other trades. The owner and sales lead should be involved in the rollout.'],
  ['Do we have to replace our current agency or tools?', 'We start by mapping what you already use, who controls each account and what can carry over. If an agency holds any assets or access, we identify what can transfer and what needs to be rebuilt before you approve the scope.'],
  ['Who makes campaign changes after launch?', 'Your team has the access and training to make day-to-day changes. Each month, your fractional CMO reviews performance with the owner and sales team, helps choose the next changes and works with your team to adjust campaigns and follow-up.'],
  ['What does the investment include?', 'The $25,000 covers the initial system build, implementation and handoff. The $1,500 monthly covers fractional CMO support. Media spend and third-party tools are budgeted separately. We confirm scope, timeline and terms together before you decide.'],
  ['What happens on the fit call?', 'We’ll look at who controls your current accounts, how inquiries become jobs and where your team needs help. Bring your priority services, service area and a rough picture of current lead flow. We’ll also discuss how your team handles urgent calls, estimates and seasonal demand.'],
];

function BookLink() {
  return <Link className={styles.button} href="/in-house-acquisition/book">Book a fit call <ArrowRight aria-hidden="true" size={19} /></Link>;
}

export default function AcquisitionOffer() {
  return (
    <main className={styles.offer}>
      <header className={styles.header}>
        <div className={styles.wrap}>
          <Link href="/" className={styles.brand} aria-label="Restoration Growth Partners home">
            <img src="/rgp-logo.png" alt="Restoration Growth Partners" width="238" height="96" />
          </Link>
          <nav aria-label="Offer navigation">
            <a href="#system">The system</a>
            <a href="#investment">Investment</a>
            <Link href="/in-house-acquisition/book">Book a fit call <ArrowRight aria-hidden="true" size={16} /></Link>
          </nav>
        </div>
      </header>

      <section className={styles.hero} aria-labelledby="offer-title">
        <div className={styles.wrap}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>For home service companies</p>
            <h1 id="offer-title">The old agency model is dead. <em>AI is the future.</em></h1>
            <p className={styles.lead}>AI-enabled home service companies can respond to leads faster, test offers sooner and put more budget behind the work that books. RGP builds that acquisition system in accounts you own, with a fractional CMO helping your team improve it every month.</p>
            <div className={styles.actions}>
              <BookLink />
              <a className={styles.secondary} href="#investment">See investment <ArrowDown aria-hidden="true" size={16} /></a>
            </div>
            <p className={styles.heroPrice}><strong>$25,000</strong> system build <span aria-hidden="true">/</span> <strong>$1,500/mo</strong> fractional CMO</p>
          </div>
          <div className={styles.heroVisual}>
            <Image src="/in-house-acquisition/home-service-team.jpg" alt="Home service team reviewing a tablet beside their service van" fill preload sizes="(max-width: 850px) calc(100vw - 36px), 540px" />
            <div className={styles.visualCaption}><KeyRound size={19} aria-hidden="true" /> Your accounts. Your customer data.</div>
          </div>
        </div>
      </section>

      <section className={styles.flow} aria-label="How the acquisition system works">
        <ol className={styles.wrap}>
          <li><Crosshair aria-hidden="true" /><div><strong>Reach the right jobs</strong><span>Campaigns for your services and ZIP codes</span></div></li>
          <li><Layers3 aria-hidden="true" /><div><strong>Follow up quickly</strong><span>Clear routing and a sales pipeline your team owns</span></div></li>
          <li><SlidersHorizontal aria-hidden="true" /><div><strong>Improve every month</strong><span>Review booked jobs and adjust with your CMO</span></div></li>
        </ol>
      </section>

      <section id="system" className={styles.section} aria-labelledby="system-title">
        <div className={styles.wrap}>
          <p className={styles.kicker}>The one-time build</p>
          <h2 id="system-title">From first click to booked job.</h2>
          <p className={styles.intro}>Speed matters when homeowners are calling several companies for the same job. Your team can route inquiries immediately, use AI to draft and test new offers, and see which campaigns put work on the schedule. You hold the logins and decide what goes live.</p>
          <div className={styles.cards}>
            {deliverables.map(({ icon: Icon, title, copy }) => (
              <article className={styles.card} key={title}>
                <Icon aria-hidden="true" size={26} />
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.ownership} aria-labelledby="ownership-title">
        <div className={styles.wrap}>
          <div>
            <p className={styles.kicker}>Your team stays in control</p>
            <h2 id="ownership-title">See it. Change it. Keep it.</h2>
            <p className={styles.intro}>Your fractional CMO sits down with the owner and sales team each month to review what turned into jobs, pinpoint where leads stalled and help adjust campaigns, budget and follow-up.</p>
          </div>
          <dl>
            {ownership.map(([label, copy]) => (
              <div key={label}><dt><Check size={20} aria-hidden="true" /> {label}</dt><dd>{copy}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="proof-title">
        <div className={styles.wrap}>
          <p className={styles.kicker}>RGP case studies</p>
          <h2 id="proof-title">Results from RGP’s restoration clients.</h2>
          <div className={styles.cards}>
            {cases.map(([name, amount, period, slug]) => (
              <article className={styles.proof} key={slug}>
                <h3>{name}</h3><strong>{amount}</strong><p>{period}</p>
                <a href={`https://www.restorationgrowthpartners.com/case-studies/${slug}`}>Read the case study <ArrowRight size={15} aria-hidden="true" /></a>
              </article>
            ))}
          </div>
          <p className={styles.note}>RGP-reported results from prior engagements. Results vary by market, budget and starting point.</p>
        </div>
      </section>

      <section id="investment" className={styles.investment} aria-labelledby="investment-title">
        <div className={styles.wrap}>
          <p className={styles.kicker}>Investment</p>
          <h2 id="investment-title">Build it once. Improve it monthly.</h2>
          <div className={styles.prices}>
            <article>
              <h3>In-house acquisition system</h3>
              <p><strong>$25,000</strong> one time</p>
              <ul><li>Campaigns, landing pages and tracking</li><li>Lead routing, pipeline and follow-up setup</li><li>AI workflow training, documentation and handoff</li></ul>
            </article>
            <article>
              <h3>Fractional CMO support</h3>
              <p><strong>$1,500</strong> per month</p>
              <ul><li>Monthly review with the owner and sales team</li><li>Campaign and follow-up adjustments with your team</li><li>Priorities informed by the jobs you book</li></ul>
            </article>
          </div>
          <p className={styles.note}>Media spend and third-party software are budgeted separately.</p>
          <BookLink />
        </div>
      </section>

      <section className={styles.section} aria-labelledby="faq-title">
        <div className={`${styles.wrap} ${styles.faq}`}>
          <h2 id="faq-title">Before you book.</h2>
          <div>{questions.map(([question, answer]) => (
            <details key={question}><summary>{question}</summary><p>{answer}</p></details>
          ))}</div>
        </div>
      </section>

      <section className={styles.close} aria-labelledby="close-title">
        <div className={styles.wrap}>
          <h2 id="close-title">Don’t miss the AI wave.</h2>
          <p>Every month you wait gives faster competitors another month to learn which offers work, tighten their follow-up and win jobs in your market. Bring your current setup to the call and we’ll map what it would take to go live with your own system.</p>
          <BookLink />
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <span>© {new Date().getFullYear()} Restoration Growth Partners</span>
          <a href="https://restoration-growth-partners.vercel.app/privacy">Privacy</a>
        </div>
      </footer>
    </main>
  );
}
