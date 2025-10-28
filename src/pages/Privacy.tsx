import React from 'react';
import Navbar from '../components/Navbar';
import MobileNav from '../components/MobileNav';
import Footer from '../components/Footer';
import { useI18n } from '../i18n';

export default function PrivacyPage({ bookingUrl }: { bookingUrl: string }) {
  const { t } = useI18n();
  return (
    <div className="text-white">
      <Navbar bookingUrl={bookingUrl} />
      <MobileNav bookingUrl={bookingUrl} />
      <main className="pt-14 md:pt-16">
        <div className="w-full bg-neutral-950">
          <section aria-label={t('legal.privacy.title')} className="mx-auto max-w-6xl px-6 py-12 space-y-4">
            <h1 className="font-serif text-3xl md:text-4xl">{t('legal.privacy.title')}</h1>
            <p className="text-white/80">{t('legal.privacy.intro')}</p>
            <div className="maroc-card p-5 space-y-3">
              <p className="text-white/80">{t('legal.privacy.data')}</p>
              <p className="text-white/80">{t('legal.privacy.cookies')}</p>
              <p className="text-white/80">{t('legal.privacy.contact')}</p>
            </div>
          </section>
        </div>
        <Footer />
      </main>
    </div>
  );
}