import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import TestimonialSection from "@/components/TestimonialSection";
import CTASection from "@/components/CTASection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection id="hero" />
      <AboutSection id="about" />
      <ServicesSection id="services" />
      <TestimonialSection />
      <CTASection id="contact" />
      
      <footer className="py-8 text-center text-sm text-muted-foreground border-t border-border/50">
        <p>© 2025 כל הזכויות שמורות</p>
      </footer>
    </div>
  );
};

export default Index;
