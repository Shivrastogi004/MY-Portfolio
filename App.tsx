import React, { useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import QuoteSection from './components/QuoteSection';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Publications from './components/Publications';
import Achievements from './components/Achievements';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';
import TrackMap from './components/TrackMap';
import ScrollLayout from './components/ScrollLayout';

function App() {
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <>
      <CustomCursor />
      
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <div className="min-h-screen bg-offWhite text-carbon font-sans selection:bg-racingRed selection:text-white">
          {/* Scroll Progress Bar */}
          <motion.div 
            className="fixed top-0 left-0 right-0 h-1 bg-racingRed origin-left z-[100]"
            style={{ scaleX }}
          />

          <Navbar />
          <TrackMap />
          
          <ScrollLayout>
            <main>
              <Hero />
              <QuoteSection />
              <Experience />
              <Projects />
              <Skills />
              <Certifications />
              
              <section id="achievements" className="py-24 px-6 md:px-12 max-w-[1920px] mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0">
                   <Publications />
                   <Achievements />
                </div>
              </section>
            </main>
            <Contact />
          </ScrollLayout>
        </div>
      )}
    </>
  );
}

export default App;