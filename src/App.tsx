import HeroSection from './components/HeroSection'
import PhilosophySection from './components/PhilosophySection'
import MenuSection from './components/MenuSection'
import Footer from './components/Footer'
import { motion, useScroll, useSpring } from 'framer-motion'

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <>
      <div className="noise-overlay pointer-events-none z-50"></div>
      
      {/* Scroll Progress Bar - Brutalist Style */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-raw-accent origin-left z-50"
        style={{ scaleX }}
      />

      <main className="min-h-screen bg-raw-bg selection:bg-raw-accent selection:text-raw-bg">
        {/* Custom cursor tracking can be added here if desired */}
        <HeroSection />
        <PhilosophySection />
        <MenuSection />
        <Footer />
      </main>
    </>
  )
}

export default App
