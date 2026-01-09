import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Check, ArrowUpRight } from "lucide-react";

const reasons = [
  "Obsessive attention to detail",
  "Fast delivery, no compromises",
  "Transparent collaboration",
  "Scalable solutions",
  "Ongoing support & maintenance",
  "Data-driven design decisions",
];

const WhyLope = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  return (
    <section ref={containerRef} className="py-32 relative overflow-hidden" id="about">
      {/* Background accent */}
      <div className="absolute inset-0 bg-mesh opacity-50" />
      <div className="absolute top-1/2 left-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[200px] -translate-y-1/2 -translate-x-1/2" />
      
      <div className="container px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block">
              Why Us
            </span>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-8">
              <span className="text-gradient-subtle">We're not just</span>
              <br />
              <span className="text-gradient">developers</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-10 leading-relaxed max-w-lg">
              We're partners in your digital journey. Our team combines technical 
              expertise with creative vision to deliver products that make an impact.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {reasons.map((reason, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-3 group"
                >
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/30 transition-colors">
                    <Check className="w-3 h-3 text-primary" />
                  </div>
                  <span className="text-sm text-foreground/80">{reason}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right visual - Interactive 3D-like element */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Outer ring */}
              <motion.div 
                style={{ rotate }}
                className="absolute inset-0 rounded-full border border-primary/20"
              />
              
              {/* Middle rings with gradient */}
              <motion.div 
                style={{ y }}
                className="absolute inset-8 rounded-full border border-accent/30"
              />
              <div className="absolute inset-16 rounded-full border border-primary/40" />
              
              {/* Center card */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="absolute inset-20 rounded-3xl glass-light border-gradient flex items-center justify-center cursor-pointer group"
              >
                <div className="text-center p-6">
                  <div className="text-5xl font-heading font-bold text-gradient mb-2">Lope</div>
                  <div className="text-sm text-muted-foreground mb-4">Digital Studio</div>
                  <ArrowUpRight className="w-5 h-5 mx-auto text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-8 right-8 px-4 py-2 rounded-full glass-light text-xs font-medium"
              >
                🚀 Fast Delivery
              </motion.div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute bottom-12 left-4 px-4 py-2 rounded-full glass-light text-xs font-medium"
              >
                💡 Innovation First
              </motion.div>
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-1/2 left-0 px-4 py-2 rounded-full glass-light text-xs font-medium"
              >
                ⚡ High Performance
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyLope;
