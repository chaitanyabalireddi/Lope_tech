import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const Founder = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-background" id="founder">
      <div className="absolute inset-0 bg-mesh opacity-30" />
      
      <div className="container px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-primary text-sm font-medium tracking-wider uppercase mb-4"
          >
            Leadership
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-4xl md:text-5xl font-bold mb-6"
          >
            Meet Our <span className="text-gradient">Founder</span>
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-24 h-1 bg-primary rounded-full"
          />
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center text-center"
          >
            <div className="relative mb-12">
              <Quote className="absolute -top-10 -left-10 w-20 h-20 text-primary/10 -z-10" />
              <h3 className="text-4xl font-bold mb-3">Dr. Krishna Sekhar Vattikuti</h3>
              <p className="text-primary text-xl font-medium">Founder & Visionary Leader</p>
              <Quote className="absolute -bottom-10 -right-10 w-20 h-20 text-primary/10 -z-10 rotate-180" />
            </div>

            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed mb-12">
              <p>
                Dr. Krishna Sekhar Vattikuti is a visionary technology entrepreneur, creative strategist, 
                and digital innovator with a strong track record of building and leading cutting-edge 
                technology and creative initiatives.
              </p>
              
              <p>
                With deep expertise at the intersection of technology, immersive media, and digital transformation, 
                he has spent his 27 years of career exploring how emerging technologies can reshape industries 
                and unlock new business opportunities.
              </p>

              <p>
                As the Founder of Lope Tech, Dr. Vattikuti is focused on building a next-generation technology 
                company that delivers innovative digital solutions powered by AI, immersive technologies, 
                and scalable digital platforms.
              </p>

              <div className="grid md:grid-cols-2 gap-8 py-8 px-4 glass-light rounded-3xl border-gradient my-8">
                <div className="text-left">
                  <p className="font-semibold text-foreground mb-2 italic">Our Mission</p>
                  <p className="text-sm">Help organizations accelerate growth, enhance digital experiences, and adapt to the rapidly evolving technology landscape.</p>
                </div>
                <div className="text-left">
                  <p className="font-semibold text-foreground mb-2 italic">Creative Leadership</p>
                  <p className="text-sm">Bridging the gap between technology, creativity, and real-world business needs through multidisciplinary collaboration.</p>
                </div>
              </div>

              <p>
                His work is driven by a commitment to innovation, strategic thinking, and the belief 
                that technology should empower people and organizations to reach new levels of possibility.
              </p>

              <div className="relative py-8">
                <p className="text-2xl font-heading font-bold text-gradient italic relative z-10">
                  "Through Lope Tech, we are building a platform for innovation designed to create scalable 
                  solutions, foster collaboration, and shape the future of digital technology."
                </p>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-24 bg-primary/5 blur-3xl -z-10" />
              </div>
            </div>

            <motion.div 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-4 group cursor-pointer glass p-4 rounded-full border border-primary/20 hover:border-primary transition-all shadow-lg"
            >
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <Quote className="w-4 h-4 text-white" />
              </div>
              <span className="font-heading font-semibold text-foreground pr-4">A Legacy of Innovation</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Founder;
