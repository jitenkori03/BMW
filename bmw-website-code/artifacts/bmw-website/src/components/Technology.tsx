import { motion } from "framer-motion";
import { Cpu, Zap, Radio } from "lucide-react";

const technologies = [
  {
    icon: <Cpu className="w-10 h-10" />,
    title: "iDrive 8 Operating System",
    description: "A seamless, intuitive interface with curved display, voice commands, and personalized settings that adapt to your preferences."
  },
  {
    icon: <Zap className="w-10 h-10" />,
    title: "xDrive All-Wheel Drive",
    description: "Intelligent system that continuously monitors driving conditions and adjusts power distribution for maximum traction and agility."
  },
  {
    icon: <Radio className="w-10 h-10" />,
    title: "Intelligent Personal Assistant",
    description: "Your voice-activated co-pilot. Control climate, navigation, and vehicle settings simply by saying 'Hey BMW'."
  }
];

export function Technology() {
  return (
    <section id="technology" className="py-32 bg-card relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-primary text-sm font-bold tracking-[0.2em] mb-4 uppercase">Innovation</h2>
            <h3 className="text-4xl md:text-6xl font-display font-bold uppercase text-white mb-6">Engineered for the Future</h3>
            <p className="text-gray-400 text-lg font-light">
              Cutting-edge technology seamlessly integrated to enhance safety, connectivity, and the sheer pleasure of driving.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="p-10 border border-white/10 bg-black/30 hover:bg-black/60 hover:border-primary/50 transition-all duration-300 group"
            >
              <div className="text-primary mb-8 group-hover:scale-110 transition-transform duration-300 origin-left">
                {tech.icon}
              </div>
              <h4 className="text-2xl font-display font-bold uppercase text-white mb-4">{tech.title}</h4>
              <p className="text-gray-400 font-light leading-relaxed">
                {tech.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
