import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section className="relative w-full h-[100vh] min-h-[800px] flex flex-col justify-between pt-8 pb-12 px-6 md:px-12 border-brutal-b">
      
      {/* Top Nav / Meta Info */}
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex justify-between items-start font-mono text-sm tracking-tight uppercase"
      >
        <div className="flex flex-col gap-1">
          <span>AURA ROASTERS</span>
          <span className="text-raw-ink/60">EST. 2026 // TOKYO</span>
        </div>
        <div className="flex gap-12 text-right">
          <nav className="hidden md:flex flex-col gap-1">
            <a href="#philosophy" className="hover:text-raw-accent transition-colors">Philosophy</a>
            <a href="#offerings" className="hover:text-raw-accent transition-colors">Offerings</a>
            <a href="#visit" className="hover:text-raw-accent transition-colors">Visit</a>
          </nav>
          <div className="flex flex-col gap-1">
            <span className="text-raw-accent">BATCH 044 ROASTING</span>
            <span className="text-raw-ink/60">COLOMBIA / WASHED</span>
          </div>
        </div>
      </motion.header>

      {/* Main Massive Typography Title and Background Image */}
      <div className="flex-1 flex flex-col justify-center relative z-10 w-full overflow-hidden">
        
        {/* Background Image Layer */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute right-0 top-0 w-2/3 h-full z-[-1] pointer-events-none mix-blend-multiply opacity-60"
        >
          <img src="/hero.jpg" alt="Roasted coffee beans on raw concrete" className="w-full h-full object-cover object-left" />
          <div className="absolute inset-0 bg-gradient-to-r from-raw-bg to-transparent"></div>
        </motion.div>

        <motion.h1 
          className="text-[12vw] leading-[0.8] tracking-tighter uppercase font-serif"
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          transition={{ delay: 0.4, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          Absolute<br />
          <span className="italic font-light ml-[8vw]">Extraction.</span>
        </motion.h1>
      </div>

      {/* Decorative Line & Bottom Footer */}
      <div className="relative mt-12 grid grid-cols-1 md:grid-cols-brutal gap-6 items-end font-mono text-xs uppercase pt-8">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-raw-ink scale-x-0 origin-left animate-[scaleX_1s_cubic-bezier(0.16,1,0.3,1)_0.8s_forwards]"></div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="md:col-span-4"
        >
          <p className="max-w-[280px] leading-relaxed normal-case">
            Coffee treated as an exact science. We source high-altitude micro-lots and roast them with brutal precision to achieve unparalleled clarity. No syrups. No distractions.
          </p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.6 }}
          className="md:col-span-8 flex justify-end"
        >
          <button className="relative group overflow-hidden border border-raw-ink px-8 py-4 font-mono text-sm uppercase tracking-widest bg-transparent mix-blend-difference hover:text-raw-bg transition-colors duration-300">
            <span className="relative z-10">Shop Beans</span>
            <div className="absolute inset-0 bg-raw-ink translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"></div>
          </button>
        </motion.div>
      </div>

      {/* CSS for specific animation missing from Tailwind */}
      <style>{`
        @keyframes scaleX {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>
    </section>
  );
}
