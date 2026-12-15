import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Script from 'next/script';
import styles from '../offer.module.css';

export const metadata: Metadata = {
  title: 'Book an Acquisition System Fit Call | RGP',
  description: 'Choose a time to discuss building your in-house client acquisition system for your home service company with RGP.',
  alternates: { canonical: '/in-house-acquisition/book' },
  robots: { index: false, follow: true },
};

const calendarUrl = 'https://api.leadconnectorhq.com/widget/booking/XOMzwYYPPwonprc5gAA2';

export default function BookAcquisitionCall() {
  return (
    <main className={`${styles.offer} ${styles.booking}`}>
      <div className={styles.wrap}>
        <Link className={styles.back} href="/in-house-acquisition"><ArrowLeft size={18} aria-hidden="true" /> Back to the offer</Link>
        <div className={styles.bookingGrid}>
          <div>
            <p className={styles.kicker}>Restoration Growth Partners</p>
            <h1>Book your fit call.</h1>
            <p>We’ll discuss what your team owns today, where inquiries stall and what it would take to bring acquisition in-house.</p>
            <p><strong>$25,000</strong> system build + <strong>$1,500/mo</strong> fractional CMO</p>
          </div>
          <section className={styles.calendar} aria-labelledby="calendar-title">
            <h2 id="calendar-title">Choose a time</h2>
            <p>Complete the calendar form to confirm your call.</p>
            <a href={calendarUrl} target="_blank" rel="noopener noreferrer">Open the calendar in a new tab</a>
            <iframe id="F8yizd8lKA788CETlCvL_1729197570697" src={calendarUrl} title="RGP fit call booking calendar" referrerPolicy="no-referrer" />
            <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="afterInteractive" />
          </section>
        </div>
      </div>
    </main>
  );
}
