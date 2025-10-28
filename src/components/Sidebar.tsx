import React from 'react';
import { FaInfoCircle, FaBed, FaUtensils, FaRoute, FaImages, FaPhone } from 'react-icons/fa';

export default function Sidebar({ bookingUrl }: { bookingUrl: string }) {
  const links = [
    { href: '#about', label: 'About', Icon: FaInfoCircle },
    { href: '#rooms', label: 'Rooms', Icon: FaBed },
    { href: '#dining', label: 'Dining', Icon: FaUtensils },
    { href: '#activities', label: 'Activities', Icon: FaRoute },
    { href: '#gallery', label: 'Gallery', Icon: FaImages },
    { href: '#contact', label: 'Contact', Icon: FaPhone },
  ];

  return (
    <aside
      className="fixed inset-y-0 left-0 z-50 hidden md:flex w-64 flex-col bg-black/40 backdrop-blur border-r border-white/10"
      aria-label="Site navigation"
    >
      <div className="px-4 py-5 border-b border-white/10">
        <div className="flex items-center gap-2" aria-label="IFNI SUNSET brand">
          <img src="/logo.svg" alt="IFNI SUNSET logo" className="h-8 w-8" />
          <span className="font-serif text-xl tracking-wide">IFNI SUNSET</span>
        </div>
      </div>

      <nav className="flex-1 px-2 py-4 space-y-1">
        {links.map(({ href, label, Icon }) => (
          <a
            key={href}
            href={href}
            className="flex items-center gap-3 px-3 py-2 rounded-md text-white/80 hover:text-white hover:bg-white/10 transition"
            aria-label={`Navigate to ${label}`}
          >
            <Icon className="text-sunset-300" aria-hidden="true" />
            <span>{label}</span>
          </a>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10">
        <a
          href={bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full rounded-md bg-sunset-500 hover:bg-sunset-400 text-white text-center font-medium py-2"
          aria-label="Book your stay on Booking.com"
        >
          Book Now
        </a>
      </div>
    </aside>
  );
}