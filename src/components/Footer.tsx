import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer id="visit" className="bg-raw-bg text-raw-ink border-t-[8px] border-raw-ink w-full px-6 md:px-12 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        
        {/* Left: Huge Logo / Manifesto */}
        <div className="flex flex-col justify-between">
          <div>
            <h3 className="font-serif text-5xl md:text-8xl uppercase tracking-tighter leading-none mb-6">AURA<br/><span className="text-raw-accent italic font-light">ROASTERS</span></h3>
            <p className="font-mono text-sm max-w-sm leading-relaxed border-l-2 border-raw-accent pl-4">
              We roast only what we can guarantee. Small batches. Total control. Absolute clarity. 
              Do not ask for milk.
            </p>
          </div>
          
          <div className="mt-16 font-mono text-xs uppercase text-raw-ink/50">
            &copy; {new Date().getFullYear()} AURA COFFEE LABS. ALL RIGHTS RESERVED.
          </div>
        </div>

        {/* Right: Contact & Info Grid */}
        <div className="grid grid-cols-2 gap-8 font-mono text-sm uppercase">
          
          <div className="flex flex-col gap-4">
            <div>
              <p className="text-raw-ink/50 mb-1 text-xs">LOCATION</p>
              <p>14-2 SHIBUYA-KU<br/>TOKYO, JAPAN 150-0002</p>
            </div>
            <div className="mt-4">
              <p className="text-raw-ink/50 mb-1 text-xs">HOURS</p>
              <p>TUE—SUN / 08:00—16:00<br/>MON / CLOSED (MAINTENANCE)</p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div>
              <p className="text-raw-ink/50 mb-1 text-xs">CONTACT</p>
              <a href="mailto:extract@auraroasters.com" className="hover:text-raw-accent transition-colors">EXTRACT@AURAROASTERS.COM</a>
              <p>+81 3 1234 5678</p>
            </div>
            <div className="mt-6 flex flex-col items-start gap-2">
              <p className="text-raw-ink/50 mb-1 text-xs">NETWORK</p>
              <a href="#" className="hover:text-raw-accent transition-colors mb-1 border-b border-transparent hover:border-raw-accent">INSTAGRAM</a>
              <a href="#" className="hover:text-raw-accent transition-colors mb-1 border-b border-transparent hover:border-raw-accent">DISPATCH (NEWSLETTER)</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
