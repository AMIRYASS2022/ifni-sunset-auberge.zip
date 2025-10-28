import React, { useEffect, useRef, useState } from 'react';
import { FaUtensils } from 'react-icons/fa';
import type { MenuCategory } from '../content/menu';
import { MENU_SECTIONS, SPECIALS } from '../content/menu';

function MenuCard({ section, className = '', style }: { section: MenuCategory; className?: string; style?: React.CSSProperties }) {
  return (
    <article className={`maroc-card p-4 md:p-5 ${className}`} style={style}>
      <header className="flex items-center gap-2 mb-3">
        {section.image ? (
          <img src={section.image} alt="" aria-hidden="true" className="h-7 w-7 rounded-md border border-white/10" />
        ) : (
          <FaUtensils className="text-sunset-400" aria-hidden="true" />
        )}
        <h3 className="font-serif text-xl">{section.title}</h3>
      </header>
      <div className="maroc-ornament mb-3"><span className="line" /><span className="diamond" /><span className="line" /></div>
      <ul className="space-y-1.5 text-white/80 text-sm">
        {section.items.map((it) => (
          <li key={it.name} className="flex items-center justify-between rounded-md px-2 py-1 hover:bg-white/5 transition-colors">
            <span>{it.name}</span>
            {it.price && <span className="text-sunset-300 font-medium">{it.price}</span>}
          </li>
        ))}
      </ul>
    </article>
  );
}

// Helper to type-safe CSS variables in inline styles
const cssVars = (vars: Record<string, string | number>) => vars as React.CSSProperties;

export default function Menu() {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      });
    }, { threshold: 0.15 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="dining" aria-label="Dining menu" ref={ref} className="maroc-section mx-auto max-w-6xl px-6 py-12 scroll-mt-20">
      {/* Floating onion rings and peppers overlay */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Onion rings (slow spin) */}
        <img src="/menu-onion.svg" alt="" aria-hidden="true" className="ornament onion animate-onion ornament--light" style={cssVars({ top: '8%', left: '4%', '--x': '0px', '--y': '0px', '--dur': '28s' })} />
        <img src="/menu-onion.svg" alt="" aria-hidden="true" className="ornament onion animate-onion ornament--bright" style={cssVars({ top: '6%', right: '6%', '--x': '0px', '--y': '0px', '--dur': '32s' })} />
        <img src="/menu-onion.svg" alt="" aria-hidden="true" className="ornament onion animate-onion" style={cssVars({ bottom: '10%', left: '10%', '--x': '0px', '--y': '0px', '--dur': '26s' })} />
        {/* Peppers (bob+wobble) */}
        <img src="/menu-pepper.svg" alt="" aria-hidden="true" className="ornament pepper animate-pepper ornament--light" style={cssVars({ bottom: '8%', right: '8%', '--x': '0px', '--y': '0px', '--r': '-6deg', '--px': '10px', '--bob': '14px', '--rw': '5deg', '--dur': '14s' })} />
        <img src="/menu-pepper.svg" alt="" aria-hidden="true" className="ornament pepper animate-pepper ornament--bright" style={cssVars({ top: '12%', left: '14%', '--x': '0px', '--y': '0px', '--r': '3deg', '--px': '8px', '--bob': '12px', '--rw': '4deg', '--dur': '13s' })} />
      </div>

      <figure className="mx-auto max-w-4xl mb-6">
        <img src="/menu-cover.svg" alt="IFNI SUNSET — Menu Marocain" className="w-full h-auto rounded-xl border border-white/10 shadow-xl" loading="lazy" />
      </figure>
      <div className="text-center mb-8 space-y-3">
        <h2 className="font-serif text-3xl md:text-4xl sr-only">Menu Marocain</h2>
        <div className="maroc-ornament"><span className="line" /><span className="diamond" /><span className="line" /></div>
        <p className="text-white/70">Plats faits maison inspirés par la côte de Sidi Ifni.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
        {MENU_SECTIONS.map((section, idx) => (
          <MenuCard
            key={section.title}
            section={section}
            className={`reveal ${visible ? 'reveal-visible' : ''}`}
            style={{ animationDelay: visible ? `${80 + idx * 80}ms` : undefined }}
          />
        ))}
      </div>

      <div className="mx-auto max-w-3xl mt-10">
        <div className={`maroc-card p-5 text-center reveal ${visible ? 'reveal-visible' : ''}`} style={{ animationDelay: visible ? `${80 + MENU_SECTIONS.length * 80}ms` : undefined }}>
          <div className="text-sunset-400 text-2xl mb-2" aria-hidden="true">🍽️</div>
          <h3 className="font-serif text-2xl mb-1">{SPECIALS.title}</h3>
          <p className="text-white/80">{SPECIALS.note}</p>
        </div>
      </div>
    </section>
  );
}