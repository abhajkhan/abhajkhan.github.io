
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/AboutSection';
import Projects from '@/components/ProjectsSection';
import Contact from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <About />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
