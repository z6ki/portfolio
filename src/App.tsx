import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import AwardsCertifications from '@/components/AwardsCertifications';
import CertificateMarquee from '@/components/CertificateMarquee';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  return (
    <div className="noise-overlay relative min-h-screen bg-ink-950 text-white">
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[80] h-0.5 origin-left bg-gradient-to-r from-accent-400 via-accent-300 to-gold-400"
      />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <AwardsCertifications />
        <CertificateMarquee />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
