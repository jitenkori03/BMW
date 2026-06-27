import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { useRef } from "react";

export function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center">
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 w-full h-full"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent z-10" />
        <img 
          src="/hero-m3.png" 
          alt="BMW M3" 
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      <div className="relative z-20 container mx-auto px-6 text-center mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h2 className="text-primary font-bold tracking-[0.2em] text-sm md:text-base mb-4 uppercase">The Ultimate Driving Machine</h2>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold text-white mb-6 leading-none">
            SHEER <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">PRECISION</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light">
            Experience the visceral thrill of engineering perfection. 
            The new BMW M3 Competition redefines the boundaries of performance.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white h-14 px-8 text-lg uppercase tracking-widest font-display rounded-none" data-testid="button-discover-m3">
              Discover M3
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/20 hover:bg-white hover:text-black text-white h-14 px-8 text-lg uppercase tracking-widest font-display rounded-none bg-black/20 backdrop-blur-sm" data-testid="button-build-yours">
              Build Yours
            </Button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white/50 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
