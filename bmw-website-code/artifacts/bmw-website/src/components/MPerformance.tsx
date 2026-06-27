import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function MPerformance() {
  return (
    <section id="m-division" className="bg-black relative overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="relative h-[50vh] lg:h-[80vh] overflow-hidden order-2 lg:order-1">
          <motion.img 
            initial={{ scale: 1.1 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
            src="/m-badge.png" 
            alt="BMW M Badge" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent lg:bg-gradient-to-t" />
        </div>
        
        <div className="flex flex-col justify-center p-12 lg:p-24 order-1 lg:order-2 bg-gradient-to-br from-card to-black">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-1 bg-red-600" />
              <div className="w-12 h-1 bg-blue-800" />
              <div className="w-12 h-1 bg-blue-400" />
            </div>
            
            <h2 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 uppercase leading-none">
              The Most Powerful Letter in the World
            </h2>
            
            <p className="text-gray-300 text-lg mb-10 font-light leading-relaxed max-w-xl">
              Born on the racetrack. Built for the road. BMW M vehicles combine motorsport DNA with everyday usability, delivering an unparalleled driving experience. Precision engineering, aggressive styling, and relentless power.
            </p>
            
            <Button size="lg" className="bg-white text-black hover:bg-gray-200 rounded-none h-14 px-10 text-lg uppercase tracking-widest font-display" data-testid="button-explore-m">
              Explore M Division
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
