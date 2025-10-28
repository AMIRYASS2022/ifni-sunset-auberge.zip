import React from 'react';
import Navbar from '../components/Navbar';
import MobileNav from '../components/MobileNav';
import Footer from '../components/Footer';
import { useI18n } from '../i18n';

export default function TermsPage({ bookingUrl }: { bookingUrl: string }) {
  const { t } = useI18n();
  return (
    <div className="text-white">
      <Navbar bookingUrl={bookingUrl} />
      <MobileNav bookingUrl={bookingUrl} />
      <main className="pt-14 md:pt-16">
        <div className="w-full bg-neutral-950">
          <section aria-label={t('legal.terms.title')} className="mx-auto max-w-6xl px-6 py-12 space-y-4">
            <h1 className="font-serif text-3xl md:text-4xl">{t('legal.terms.title')}</h1>
            <p className="text-white/80">{t('legal.terms.intro')}</p>
            <div className="maroc-card p-5 space-y-3">
              <p className="text-white/80">{t('legal.terms.booking')}</p>
              <p className="text-white/80">{t('legal.terms.liability')}</p>
              <p className="text-white/80">{t('legal.terms.contact')}</p>
            </div>
          </section>
        </div>
        <Footer />
      </main>
    </div>
  );
}