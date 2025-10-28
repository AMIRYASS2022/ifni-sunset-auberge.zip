import React from 'react';
import { useI18n } from '../i18n';
import { Link } from 'react-router-dom';

export default function Footer() {
  const { t, lang } = useI18n();
  return (
    <footer className="bg-black/40 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <section aria-label="Contact">
          <h3 className="font-serif text-2xl">{t('footer.contactLocation')}</h3>
          <p className="text-white/80 mt-2">Hay Adoufgir, Sidi Ifni, Morocco</p>
          <p className="text-white/60 text-sm mt-1">Open year-round. Airport transfers available from Agadir (170km) and Tiznit (70km).</p>
          <a href="https://www.google.com/maps/place/Sidi+Ifni" target="_blank" rel="noopener noreferrer" className="text-sunset-300 underline mt-2 inline-block">{t('footer.viewOnMaps')}</a>
          {/* Added direct contact info */}
          <ul className="mt-3 space-y-1 text-sm">
            <li>
              <a href="tel:+212669441741" className="text-white/90 hover:text-white" aria-label="Call +212 669 441 741">
                <span className="font-medium">{t('footer.phone')}</span>
                <span className="ml-2">+212 669 441 741</span>
              </a>
            </li>
            <li>
              <a href="mailto:Ifnisunset@gmail.com" className="text-white/90 hover:text-white" aria-label="Email Ifnisunset@gmail.com">
                <span className="font-medium">{t('footer.email')}</span>
                <span className="ml-2">Ifnisunset@gmail.com</span>
              </a>
            </li>
          </ul>
        </section>
        <section aria-label="Availability">
          <h3 className="font-serif text-2xl">{t('footer.availability')}</h3>
          <p className="text-white/80 mt-2">{t('footer.bestRates')}</p>
          <p className="text-white/60 text-sm mt-1">{t('footer.reserveViaBooking')}</p>
        </section>
        <section aria-label="Map Embed">
          <div className="rounded-lg overflow-hidden border border-white/10">
            <iframe
              title="Sidi Ifni Map"
              src="https://www.google.com/maps?q=Sidi+Ifni&output=embed"
              width="100%"
              height="200"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </div>
      <div className="text-center text-white/50 text-sm py-3">© {new Date().getFullYear()} IFNI SUNSET</div>
      <nav className="text-center text-white/60 text-sm pb-6">
        <Link to={`/${lang}/privacy`} className="hover:text-white">{t('legal.privacy.title')}</Link>
        <span className="mx-2">•</span>
        <Link to={`/${lang}/terms`} className="hover:text-white">{t('legal.terms.title')}</Link>
      </nav>
    </footer>
  );
}