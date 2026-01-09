import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Smartphone, Globe, Rocket, Palette, Code, Zap } from "lucide-react";

const services = [
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description: "Native and cross-platform apps that deliver seamless experiences across all devices.",
    gradient: "from-primary to-primary/80",
  },
  {
    icon: Globe,
    title: "Web Development",
    description: "Lightning-fast, responsive websites built with cutting-edge technology.",
    gradient: "from-primary to-accent",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Beautiful, intuitive interfaces that engage and convert users.",
    gradient: "from-accent to-accent/80",
  },
  {
    icon: Code,
    title: "Custom Software",
    description: "Tailored solutions engineered to solve your unique challenges.",
    gradient: "from-accent to-primary",
  },
  {
    icon: Rocket,
    title: "Product Strategy",
    description: "From concept to launch, we guide your digital product journey.",
    gradient: "from-primary to-accent",
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Optimized applications that deliver exceptional speed and UX.",
    gradient: "from-accent to-primary",
  },
];

const ServiceCard = ({ service, index }: { service: typeof services[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative"
    >
      <div className="relative p-8 rounded-3xl glass-light hover:bg-foreground/[0.03] transition-all duration-500 h-full border-gradient">
        {/* Icon with gradient background */}
        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.gradient} p-[1px] mb-6`}>
          <div className="w-full h-full rounded-2xl bg-card flex items-center justify-center">
            <service.icon className="w-6 h-6 text-primary" />
          </div>
        </div>
        
        <h3 className="font-heading text-xl font-semibold mb-3 group-hover:text-gradient transition-all duration-300">
          {service.title}
        </h3>
        <p className="text-muted-foreground leading-relaxed text-sm">
          {service.description}
        </p>

        {/* Hover effect */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      </div>
    </motion.div>
  );
};

const Services = () => {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  return (
    <section className="py-32 relative" id="services">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />

      <div className="container px-4 md:px-6 relative z-10">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block">
            What We Do
          </span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-gradient-subtle">Services that</span>
            <br />
            <span className="text-gradient">drive results</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            End-to-end digital solutions crafted to transform your business.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
