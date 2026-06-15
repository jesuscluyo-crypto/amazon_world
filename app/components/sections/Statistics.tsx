'use client';

import { useEffect, useState } from 'react';

interface StatItem {
  value: number;
  label: string;
  icon: string;
}

const stats: StatItem[] = [
  { value: 15000, label: 'PASAJEROS FELICES', icon: '👥' },
  { value: 40, label: 'DESTINOS ÚNICOS', icon: '🗺️' },
  { value: 30, label: 'AÑOS DE EXPERIENCIA', icon: '✓' },
  { value: 100, label: 'COMPROMISO ECO', icon: '🌱' },
];

export default function Statistics() {
  const [counts, setCounts] = useState(stats.map(() => 0));
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted) {
          setHasStarted(true);

          stats.forEach((stat, idx) => {
            let currentCount = 0;
            const interval = setInterval(() => {
              currentCount += stat.value / 50;
              if (currentCount >= stat.value) {
                setCounts((prev) => {
                  const newCounts = [...prev];
                  newCounts[idx] = stat.value;
                  return newCounts;
                });
                clearInterval(interval);
              } else {
                setCounts((prev) => {
                  const newCounts = [...prev];
                  newCounts[idx] = Math.floor(currentCount);
                  return newCounts;
                });
              }
            }, 30);
          });
        }
      },
      { threshold: 0.5 }
    );

    const element = document.getElementById('statistics-section');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [hasStarted]);

  return (
    <section id="statistics-section" className="py-24 bg-surface px-6 md:px-16 border-b border-outline-variant/30">
      <div className="max-w-container-max mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="text-center">
            <div className="w-12 h-12 bg-surface-container-low rounded-2xl flex items-center justify-center mx-auto mb-4 border border-outline-variant/20">
              <span className="text-2xl">{stat.icon}</span>
            </div>
            <div className="text-4xl font-display-lg text-primary mb-1">{counts[idx]}</div>
            <p className="font-label-upper text-secondary text-10px">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
