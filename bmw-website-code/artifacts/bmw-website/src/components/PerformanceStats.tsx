import { useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { label: "0-60 MPH", value: 3.4, suffix: "s", decimals: 1 },
  { label: "Horsepower", value: 600, suffix: "+", decimals: 0 },
  { label: "Motorsport Years", value: 50, suffix: "+", decimals: 0 },
  { label: "Vehicles Delivered", value: 1, suffix: "M+", decimals: 0 },
];

function AnimatedNumber({ value, decimals = 0 }: { value: number, decimals?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000; // ms
      const increment = value / (duration / 16); // 60fps

      const timer = setInterval(() => {
        start += increment;
        if (start >= value) {
          setDisplayValue(value);
          clearInterval(timer);
        } else {
          setDisplayValue(start);
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return <span ref={ref}>{displayValue.toFixed(decimals)}</span>;
}

export function PerformanceStats() {
  return (
    <section id="performance" className="py-24 bg-black border-y border-white/10 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-primary/20 to-transparent opacity-50" />
      <div className="absolute top-0 left-2/4 w-px h-full bg-gradient-to-b from-transparent via-white/10 to-transparent opacity-30" />
      <div className="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-transparent via-primary/20 to-transparent opacity-50" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 divide-x divide-white/5">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`flex flex-col items-center justify-center text-center ${index === 0 ? '' : 'pl-8'}`}
            >
              <div className="text-5xl md:text-7xl font-display font-bold text-white mb-2 flex items-baseline">
                <AnimatedNumber value={stat.value} decimals={stat.decimals} />
                <span className="text-3xl md:text-5xl text-primary">{stat.suffix}</span>
              </div>
              <p className="text-sm md:text-base text-gray-400 uppercase tracking-widest font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
