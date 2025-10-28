import React from 'react';
import { FaHome, FaInfoCircle, FaBed, FaUtensils, FaRoute, FaImages, FaPhone } from 'react-icons/fa';
import { useI18n } from '../i18n';
import { useNavigate } from 'react-router-dom';

export default function Navbar({ bookingUrl }: { bookingUrl: string }) {
  const { t, lang, setLang } = useI18n();
  const navigate = useNavigate();
  const links = [
    { href: '#home', label: t('nav.home'), Icon: FaHome },
    { href: '#about', label: t('nav.about'), Icon: FaInfoCircle },
    { href: '#rooms', label: t('nav.rooms'), Icon: FaBed },
    { href: '#dining', label: t('nav.dining'), Icon: FaUtensils },
    { href: '#activities', label: t('nav.activities'), Icon: FaRoute },
    { href: '#gallery', label: t('nav.gallery'), Icon: FaImages },
    { href: '#contact', label: t('nav.contact'), Icon: FaPhone },
  ];

  function go(href: string) {
    const section = href.replace('#', '');
    navigate(`/${lang}/?section=${section}`);
  }

  return (
    <header className="hidden md:block fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur border-b border-white/10" aria-label="Main menu">
      <div className="mx-auto max-w-6xl px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2" aria-label="IFNI SUNSET brand">
          <img src="/logo.svg" alt="IFNI SUNSET logo" className="h-8 w-8" />
          <span className="font-serif text-xl tracking-wide">{t('brand.name')}</span>
        </div>
         <nav className="flex items-center gap-4">
          {links.map(({ href, label, Icon }) => (
            <button key={href} onClick={() => go(href)} className="flex items-center gap-2 text-white/80 hover:text-white">
              <Icon className="text-sunset-300" aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 rounded-md bg-sunset-500 hover:bg-sunset-400 text-white font-medium px-3 py-2"
            aria-label={t('aria.bookOnBooking')}
          >
            {t('nav.bookNow')}
          </a>
          <select
            aria-label="Language selector"
            value={lang}
            onChange={(e) => setLang(e.target.value as any)}
            className="ml-3 bg-white/10 text-white border border-white/20 rounded-md px-2 py-1 focus:outline-none"
          >
            <option value="en">EN</option>
            <option value="es">ES</option>
            <option value="fr">FR</option>
            <option value="ar">AR</option>
          </select>
        </nav>
      </div>
    </header>
  );
}