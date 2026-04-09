import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustedBy from "@/components/TrustedBy";
import Services from "@/components/Services";
import WhyLope from "@/components/WhyLope";
import Portfolio from "@/components/Portfolio";
import Founder from "@/components/Founder";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import MouseFollower from "@/components/MouseFollower";

const Index = () => {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <MouseFollower />
      <Navbar />
      <Hero />
      <TrustedBy />
      <Services />
      <WhyLope />
      <Portfolio />
      <Founder />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
