import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const models = [
  {
    id: "3series",
    name: "BMW 3 Series",
    tagline: "The iconic sports sedan.",
    price: "$44,500",
    image: "/model-3series.png",
  },
  {
    id: "m5",
    name: "BMW M5",
    tagline: "Executive performance redefined.",
    price: "$110,900",
    image: "/model-m5.png",
  },
  {
    id: "x5",
    name: "BMW X5",
    tagline: "The luxury sports activity vehicle.",
    price: "$65,200",
    image: "/model-x5.png",
  }
];

export function Models() {
  return (
    <section id="models" className="py-32 bg-card text-white relative z-20">
      <div className="container mx-auto px-6">
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-primary text-sm font-bold tracking-[0.2em] mb-2 uppercase">Vehicle Portfolio</h2>
            <h3 className="text-4xl md:text-6xl font-display font-bold uppercase">The Lineup</h3>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Button variant="link" className="text-white hover:text-primary uppercase tracking-widest font-display group p-0 text-lg">
              View All Models <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {models.map((model, index) => (
            <motion.div
              key={model.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group relative bg-black/40 border border-white/5 overflow-hidden hover:border-primary/50 transition-colors duration-500 cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden bg-black/50">
                <img 
                  src={model.image} 
                  alt={model.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100" 
                />
              </div>
              <div className="p-8 relative z-10 bg-gradient-to-t from-black via-black/80 to-transparent -mt-20">
                <h4 className="text-3xl font-display font-bold uppercase mb-2 group-hover:text-primary transition-colors">{model.name}</h4>
                <p className="text-gray-400 mb-6 font-light">{model.tagline}</p>
                <div className="flex items-center justify-between border-t border-white/10 pt-4">
                  <div>
                    <span className="text-xs text-gray-500 uppercase tracking-wider block mb-1">Starting at</span>
                    <span className="text-xl font-bold">{model.price}</span>
                  </div>
                  <Button variant="ghost" size="icon" className="rounded-full bg-white/5 hover:bg-primary hover:text-white" data-testid={`button-view-${model.id}`}>
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
