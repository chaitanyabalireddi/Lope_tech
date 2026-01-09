import { motion } from "framer-motion";
import { Github, Twitter, Linkedin, Dribbble } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const links = {
    company: ["About", "Careers", "Blog", "Contact"],
    services: ["Web Development", "Mobile Apps", "UI/UX Design", "Consulting"],
  };

  const social = [
    { icon: Twitter, href: "#" },
    { icon: Linkedin, href: "#" },
    { icon: Dribbble, href: "#" },
    { icon: Github, href: "#" },
  ];

  return (
    <footer className="py-20 border-t border-border/50 relative">
      <div className="absolute inset-0 bg-gradient-to-t from-secondary/30 to-transparent" />
      
      <div className="container px-4 md:px-6 relative z-10">
        <div className="grid md:grid-cols-12 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="text-4xl font-heading font-bold text-gradient mb-4">Lope</div>
              <p className="text-muted-foreground leading-relaxed max-w-sm mb-6">
                Building exceptional digital experiences that help businesses 
                grow and thrive in the modern world.
              </p>
              
              {/* Social */}
              <div className="flex items-center gap-3">
                {social.map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    className="w-10 h-10 rounded-full glass-light flex items-center justify-center hover:bg-primary/10 hover:border-primary/30 transition-all"
                    data-hover
                  >
                    <item.icon className="w-4 h-4 text-muted-foreground" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Links */}
          <div className="md:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="font-heading font-semibold mb-6 text-foreground">Company</h4>
              <ul className="space-y-4">
                {links.company.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm" data-hover>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          <div className="md:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="font-heading font-semibold mb-6 text-foreground">Services</h4>
              <ul className="space-y-4">
                {links.services.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm" data-hover>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-muted-foreground text-sm">
            © {currentYear} Lope. All rights reserved.
          </p>
          <div className="flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors" data-hover>Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors" data-hover>Terms of Service</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
