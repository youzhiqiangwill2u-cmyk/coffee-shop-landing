import { motion } from 'framer-motion';

export default function PhilosophySection() {
  return (
    <section id="philosophy" className="w-full relative bg-raw-ink text-raw-bg py-24 md:py-48 px-6 md:px-12 border-brutal-b overflow-hidden">
      
      {/* Background Text Marquee */}
      <div className="absolute top-1/2 -translate-y-1/2 left-0 w-[200vw] text-[20vw] leading-none font-bold uppercase tracking-tighter opacity-5 pointer-events-none select-none flex whitespace-nowrap overflow-hidden">
        <div className="animate-marquee">
          METHODOLOGY · METHODOLOGY · METHODOLOGY · METHODOLOGY · 
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-brutal gap-y-16 gap-x-6">
        
        {/* Left Column - Image Placeholder mimicking a high contrast chemical photo */}
        <div className="md:col-span-5 h-[60vh] min-h-[400px] border border-raw-bg p-2 relative group overflow-hidden bg-raw-ink">
          {/* Simulated Image Texture */}
          <motion.div 
            initial={{ scale: 1.1, filter: 'grayscale(100%) brightness(0.8)' }}
            whileInView={{ scale: 1, filter: 'grayscale(30%) brightness(1.2)' }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="w-full h-full bg-raw-bg/10 relative"
          >
            <div className="absolute inset-0 bg-raw-bg mix-blend-overlay opacity-10"></div>
            <img src="/hero.jpg" alt="Industrial coffee roaster dials" className="w-full h-full object-cover" />
            <div className="absolute bottom-4 left-4 font-mono text-[10px] text-raw-bg uppercase z-10 bg-raw-ink/50 px-2 py-1">
              FIG. 01 / THERMAL CONTROL
            </div>
          </motion.div>
        </div>

        {/* Spacer */}
        <div className="hidden md:block md:col-span-1"></div>

        {/* Right Column - Text & Data */}
        <div className="md:col-span-6 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-serif leading-tight mb-8">
              We eliminated intuition.<br/>
              <span className="text-raw-accent italic font-light">Data is the only variable.</span>
            </h2>
            
            <p className="font-mono text-sm leading-relaxed text-raw-bg/80 mb-12 max-w-md">
              The conventional approach to roasting relies on "art". We reject this. 
              By mapping the thermal degradation of green coffee down to the millisecond, 
              we extract specific flavor compounds while leaving astringency in the chaff. 
              The result is terrifyingly clean.
            </p>

            {/* Brutalist Data Grid */}
            <div className="grid grid-cols-2 gap-4 font-mono text-xs border-t border-raw-bg/30 pt-6">
              <div>
                <p className="text-raw-bg/50 mb-1">ROAST PROFILE</p>
                <p className="text-lg">OMNI-LIGHT</p>
              </div>
              <div>
                <p className="text-raw-bg/50 mb-1">DRUM SPEED</p>
                <p className="text-lg">52 RPM</p>
              </div>
              <div>
                <p className="text-raw-bg/50 mb-1">CHARGE TEMP</p>
                <p className="text-lg">192°C</p>
              </div>
              <div>
                <p className="text-raw-bg/50 mb-1">R.O.R CAP</p>
                <p className="text-lg text-raw-accent">14°C / MIN</p>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
