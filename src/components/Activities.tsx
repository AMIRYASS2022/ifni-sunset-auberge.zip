import React from 'react';
import { FaWater, FaRoute, FaLandmark, FaMountain, FaUtensils, FaHorse, FaSun } from 'react-icons/fa';

const ACTIVITIES = [
  { title: 'Surf & Watersports', category: 'Outdoor', desc: "Sidi Ifni’s coastline offers consistent, friendly breaks for surfers of every level. We can arrange lessons, board rental and local guides.", icon: FaWater },
  { title: 'Beach & Sunset Walks', category: 'Outdoor', desc: "Walk the long, quiet beaches at golden hour — the auberge’s terrace is a front-row seat for the famous Ifni sunsets.", icon: FaSun },
  { title: 'Guided Local Tours & Culture', category: 'Culture', desc: "Explore Sidi Ifni’s markets, local fishing spots and nearby cultural sites with a private guide who knows the area.", icon: FaLandmark },
  { title: 'Yoga & Wellness', category: 'Wellness', desc: "Morning and evening yoga sessions can be organized on the terrace — a calm way to greet the sunrise or unwind after a surf.", icon: FaMountain },
  { title: 'Cycling & Hiking', category: 'Outdoor', desc: "The region’s coastal roads and trails are ideal for cycling and short hikes, with scenic viewpoints and seaside villages.", icon: FaRoute },
  { title: 'Cooking Classes & Themed Dinners', category: 'Kitchen', desc: "Join small-group cooking sessions to learn Moroccan recipes, or reserve a themed dinner prepared by our kitchen.", icon: FaUtensils },
  { title: 'Horse Riding & Excursions', category: 'Outdoor', desc: "Horseback rides along the coast and curated excursions are available on request for a different view of the coast.", icon: FaHorse }
];

export default function Activities() {
  return (
    <section id="activities" aria-label="Activities & Adventures" className="relative space-y-6 text-center py-12 scroll-mt-20">
      {/* Solid background to prevent hero showing through */}
      <div className="absolute inset-0 -z-10 bg-neutral-950" aria-hidden="true" />

      <h2 className="font-serif text-3xl md:text-4xl">Activities & Adventures</h2>
      <p className="text-white/80 max-w-3xl mx-auto">From cultural experiences to ocean adventures — something for everyone.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {ACTIVITIES.map((a) => {
          const Icon = a.icon;
          return (
            <article key={a.title} className="bg-white/5 rounded-lg p-4 border border-white/10 text-center">
              <div className="flex items-center justify-center gap-3">
                <Icon className="text-sunset-300" size={28} aria-hidden="true" />
                <div>
                  <p className="text-xs uppercase tracking-wide text-white/60">{a.category}</p>
                  <h3 className="font-serif text-xl mt-0">{a.title}</h3>
                </div>
              </div>
              <p className="text-white/80 text-sm mt-2">{a.desc}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}