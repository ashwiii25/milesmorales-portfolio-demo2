import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { Loader } from './components/Loader';
import { CustomCursor } from './components/CustomCursor';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Projects } from './sections/Projects';
import { Clients } from './sections/Clients';
import { Contact } from './sections/Contact';

export default function App() {
  const [loading, setLoading] = useState(true);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  // Prevent scrolling while loading
  useEffect(() => {
    if (loading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [loading]);

  return (
    <>
      <div className="bg-noise" />
      <CustomCursor />
      
      {loading && <Loader onComplete={() => setLoading(false)} />}
      
      {/* We fade in the main content when loading is almost done inside Loader, or just show it */}
      <main className={`overflow-x-hidden transition-opacity duration-1000 ${loading ? 'opacity-0' : 'opacity-100'}`}>
        <Hero />
        <About />
        <Projects />
        <Clients />
        <Contact />
      </main>
    </>
  );
}
