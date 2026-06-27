import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function ConfiguratorCTA() {
  return (
    <section className="py-40 bg-black relative overflow-hidden flex items-center justify-center">
      {/* Dynamic background effect */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-black to-primary/20 opacity-30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 blur-[120px] rounded-full" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-6xl md:text-8xl font-display font-bold text-white mb-8 uppercase leading-none tracking-tight">
            Design Your <br />
            <span className="text-primary">Masterpiece</span>
          </h2>
          <p className="text-xl text-gray-300 mb-12 font-light max-w-2xl mx-auto">
            Choose colors, wheels, interior trims, and performance options to create a BMW that is uniquely yours.
          </p>
          
          <Button size="lg" className="bg-primary hover:bg-white hover:text-black text-white rounded-none h-16 px-12 text-xl uppercase tracking-widest font-display transition-all duration-300 shadow-[0_0_40px_rgba(28,110,191,0.5)] hover:shadow-[0_0_60px_rgba(255,255,255,0.3)]" data-testid="button-build-yours-cta">
            Build Your BMW
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
