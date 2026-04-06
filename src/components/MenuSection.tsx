import { motion } from 'framer-motion';

const BEANS = [
  {
    origin: 'ETHIOPIA / YIRGACHEFFE',
    process: 'WASHED // 72H FERMENTATION',
    notes: 'JASMINE, BERGAMOT, WHITE PEACH',
    price: '$24.00'
  },
  {
    origin: 'COLOMBIA / HUILA',
    process: 'THERMAL SHOCK ANAEROBIC',
    notes: 'PASSIONFRUIT, CACAO NIBS, RUM',
    price: '$32.00'
  },
  {
    origin: 'PANAMA / BOQUETE',
    process: 'NATURAL GEISHA',
    notes: 'COFFEE BLOSSOM, PAPAYA, HONEY',
    price: '$65.00'
  },
  {
    origin: 'KENYA / NYERI',
    process: 'DOUBLE WASHED',
    notes: 'BLACKCURRANT, GRAPEFRUIT, TOMATO',
    price: '$28.00'
  }
];

export default function MenuSection() {
  return (
    <section id="offerings" className="w-full py-24 md:py-32 px-6 md:px-12 border-brutal-b bg-raw-bg">
      <div className="grid grid-cols-1 md:grid-cols-brutal gap-y-12 gap-x-6">
        
        {/* Header Column */}
        <div className="md:col-span-3 font-mono">
          <h2 className="text-xl uppercase tracking-tight mb-2 border-b border-raw-ink pb-2">Current Harvest</h2>
          <p className="text-xs text-raw-ink/60 lowercase">
            Selection rotates based on optimal bean density and moisture content.
          </p>
        </div>

        {/* Menu Items - Brutalist Table Alternative */}
        <div className="md:col-span-9 flex flex-col font-mono text-sm uppercase">
          {/* Table Header */}
          <div className="hidden md:grid grid-cols-12 gap-4 border-b border-raw-ink pb-4 mb-4 text-raw-ink/40 text-xs">
            <div className="col-span-4">Origin / Region</div>
            <div className="col-span-4">Processing Method</div>
            <div className="col-span-3">Tasting Notes</div>
            <div className="col-span-1 text-right">Price</div>
          </div>

          {/* Rows */}
          <div className="flex flex-col border-b border-raw-ink">
            {BEANS.map((bean, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                viewport={{ once: true, margin: "-50px" }}
                className="group grid grid-cols-1 md:grid-cols-12 gap-y-2 gap-x-4 border-t border-raw-ink py-6 hover:bg-raw-ink hover:text-raw-bg transition-colors duration-200 cursor-pointer px-4 -mx-4"
              >
                <div className="md:col-span-4 font-bold tracking-tight">
                  <span className="text-raw-accent mr-3 inline-block transition-transform duration-300 group-hover:translate-x-2">→</span>
                  {bean.origin}
                </div>
                <div className="md:col-span-4 text-raw-ink/70 group-hover:text-raw-bg/70">{bean.process}</div>
                <div className="md:col-span-3 italic group-hover:text-raw-accent">{bean.notes}</div>
                <div className="md:col-span-1 md:text-right">{bean.price}</div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-12 flex justify-end">
             <button className="border border-raw-ink px-8 py-3 bg-transparent hover:bg-raw-accent hover:text-raw-bg hover:border-raw-accent transition-all duration-300">
               VIEW ARCHIVE
             </button>
          </div>
        </div>

      </div>
    </section>
  );
}
