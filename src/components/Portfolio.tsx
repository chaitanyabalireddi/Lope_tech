import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Shoe Pit",
    category: "E-commerce",
    description: "A modern e-commerce platform for premium footwear with an elegant shopping experience.",
    image: "/shoepit.png",
    gradient: "from-primary/80 to-primary/60",
  },
  {
    title: "Amakh Website",
    category: "Web Application",
    description: "A cutting-edge web application delivering innovative digital solutions.",
    image: "/amakh it.png",
    gradient: "from-accent/80 to-accent/60",
  },
];

const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group relative rounded-3xl overflow-hidden cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-hover
    >
      {/* Image */}
      <div className="aspect-[4/3] overflow-hidden">
        <motion.img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      </div>
      
      {/* Overlay */}
      <motion.div
        className={`absolute inset-0 bg-gradient-to-t ${project.gradient} mix-blend-multiply`}
        initial={{ opacity: 0.3 }}
        animate={{ opacity: isHovered ? 0.7 : 0.3 }}
        transition={{ duration: 0.3 }}
      />
      
      {/* Content */}
      <div className="absolute inset-0 p-8 flex flex-col justify-end">
        <motion.div
          animate={{ y: isHovered ? -10 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <span className="text-sm text-foreground/80 font-medium mb-2 block">
            {project.category}
          </span>
          <h3 className="font-heading text-2xl md:text-3xl font-bold mb-3">
            {project.title}
          </h3>
          <motion.p
            className="text-foreground/70 text-sm max-w-xs"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
            transition={{ duration: 0.3 }}
          >
            {project.description}
          </motion.p>
        </motion.div>
        
        {/* Arrow */}
        <motion.div
          className="absolute top-6 right-6 w-12 h-12 rounded-full bg-foreground/10 backdrop-blur-sm flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0.8 }}
          transition={{ duration: 0.3 }}
        >
          <ArrowUpRight className="w-5 h-5 text-foreground" />
        </motion.div>
      </div>
    </motion.div>
  );
};

const Portfolio = () => {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  return (
    <section className="py-32 relative" id="work">
      <div className="container px-4 md:px-6">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16"
        >
          <div>
            <span className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block">
              Selected Work
            </span>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold">
              <span className="text-gradient-subtle">Projects we're</span>
              <br />
              <span className="text-gradient">proud of</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md">
            A selection of our best work showcasing our expertise across different industries.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
